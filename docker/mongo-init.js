// MongoDB 初始化腳本
// 創建 mcu_database 資料庫和初始集合

db = db.getSiblingDB('mcu_database');

// 創建一個初始集合（可以根據需要修改）
db.createCollection('init');

// 插入一個初始文檔以確保資料庫被創建
db.init.insertOne({
    created_at: new Date(),
    message: 'Database initialized successfully'
});

print('mcu_database has been created successfully');

