use serde::Serialize;
use std::process::Command;
use std::sync::atomic::{AtomicBool, Ordering};

static SERVER_RUNNING: AtomicBool = AtomicBool::new(false);

#[derive(Debug, Serialize, Clone)]
pub struct ServerStatus {
    pub running: bool,
    pub port: Option<u16>,
}

#[tauri::command]
pub fn start_server() -> Result<u16, String> {
    if SERVER_RUNNING.load(Ordering::SeqCst) {
        return Ok(3456);
    }

    // Check if ccr is available
    let ccr_check = Command::new("ccr").arg("--version").output();
    match ccr_check {
        Ok(output) if output.status.success() => {
            // Start ccr server in background
            let child = Command::new("ccr")
                .arg("start")
                .spawn();

            match child {
                Ok(_) => {
                    SERVER_RUNNING.store(true, Ordering::SeqCst);
                    Ok(3456)
                }
                Err(e) => Err(format!("Failed to start CCR server: {}", e)),
            }
        }
        _ => Err("CCR is not installed. Please run: npm install -g @musistudio/claude-code-router".to_string()),
    }
}

#[tauri::command]
pub fn stop_server() -> Result<(), String> {
    if !SERVER_RUNNING.load(Ordering::SeqCst) {
        return Ok(());
    }

    let output = Command::new("ccr").arg("stop").output();

    match output {
        Ok(_) => {
            SERVER_RUNNING.store(false, Ordering::SeqCst);
            Ok(())
        }
        Err(e) => Err(format!("Failed to stop server: {}", e)),
    }
}

#[tauri::command]
pub fn get_server_status() -> Result<ServerStatus, String> {
    Ok(ServerStatus {
        running: SERVER_RUNNING.load(Ordering::SeqCst),
        port: if SERVER_RUNNING.load(Ordering::SeqCst) {
            Some(3456)
        } else {
            None
        },
    })
}

#[tauri::command]
pub fn restart_server() -> Result<(), String> {
    stop_server()?;
    start_server()?;
    Ok(())
}