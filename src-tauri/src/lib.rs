// 贵金属监控桌面插件

use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::sync::Mutex;
use std::sync::LazyLock;

#[derive(Debug, Serialize, Clone)]
pub struct MetalData {
    name: String,
    price: f64,
    change: f64,
    change_percent: f64,
}

#[derive(Debug, Deserialize)]
struct GoldApiResponse {
    price: f64,
    #[serde(default)]
    ch: Option<f64>,
    #[serde(default)]
    chp: Option<f64>,
}

// 存储开盘价用于计算涨跌（每日第一次获取的价格）
static OPEN_PRICES: LazyLock<Mutex<HashMap<String, f64>>> = LazyLock::new(|| Mutex::new(HashMap::new()));

async fn fetch_metal(client: &reqwest::Client, symbol: &str, name: &str) -> Option<MetalData> {
    let url = format!("https://api.gold-api.com/price/{}", symbol);
    
    let response = client.get(&url).send().await.ok()?;
    let data: GoldApiResponse = response.json().await.ok()?;
    
    // 优先使用 API 返回的涨跌数据，否则自己计算
    let (change, change_percent) = if let (Some(ch), Some(chp)) = (data.ch, data.chp) {
        (ch, chp)
    } else {
        // 使用开盘价计算涨跌
        let mut open_prices = OPEN_PRICES.lock().unwrap();
        let open_price = *open_prices.entry(symbol.to_string()).or_insert(data.price);
        let ch = data.price - open_price;
        let chp = if open_price > 0.0 { (ch / open_price) * 100.0 } else { 0.0 };
        (ch, chp)
    };
    
    Some(MetalData {
        name: name.to_string(),
        price: data.price,
        change,
        change_percent,
    })
}

#[tauri::command]
async fn fetch_metals_data() -> Result<Vec<MetalData>, String> {
    let client = reqwest::Client::builder()
        .timeout(std::time::Duration::from_secs(30))
        .build()
        .map_err(|e| e.to_string())?;

    // 并发请求所有金属数据
    let (gold, silver, platinum) = tokio::join!(
        fetch_metal(&client, "XAU", "黄金"),
        fetch_metal(&client, "XAG", "白银"),
        fetch_metal(&client, "XPT", "铂金")
    );

    let mut results: Vec<MetalData> = Vec::new();
    
    if let Some(data) = gold {
        results.push(data);
    }
    if let Some(data) = silver {
        results.push(data);
    }
    if let Some(data) = platinum {
        results.push(data);
    }

    if results.is_empty() {
        return Err("无法获取数据".to_string());
    }

    Ok(results)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_http::init())
        .invoke_handler(tauri::generate_handler![fetch_metals_data])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
