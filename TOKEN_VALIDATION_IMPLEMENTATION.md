# Token 驗證與自動登出功能實作說明

## 概述

已成功實作自動 Token 驗證與登出機制，解決 Token 過期或無效時無法自動導向登入頁面的問題。

## 實作內容

### 1. 核心功能模組

#### `src/lib/api.ts` (新建)
- **集中式 API 實例管理**
- 提供 `createApiInstance()` 函數建立統一的 axios 實例
- **請求攔截器**: 自動在所有 API 請求中添加 Authorization header
- **回應攔截器**: 自動捕獲 401 未授權錯誤，清除 token 並重導向到登入頁

```typescript
// 主要功能
- 自動添加 Bearer Token 到所有請求
- 捕獲 401 錯誤自動登出
- 自動重導向到登入頁面 (/)
```

#### `src/lib/auth.ts` (更新)
新增功能：
- `checkTokenStatus(token: string)`: 呼叫 `/auth/token/status` API 檢查 token 狀態
- `logout()`: 清除 cookie 中的 token 和 email

#### `src/lib/useAuth.ts` (更新)
增強的身份驗證 Hook：
- 頁面載入時自動驗證 token
- 呼叫 API 檢查 token 狀態（VALID / EXPIRED / INVALID）
- Token 過期或無效時自動登出並重導向
- 提供 `isChecking` 狀態，用於顯示載入畫面

### 2. UI 元件

#### `src/components/SessionExpiredDialog.tsx` (新建)
- 登入逾時提示對話框
- 5 秒倒數計時自動跳轉
- 提供立即返回登入按鈕

#### `src/app/dashboard/layout.tsx` (更新)
- 整合 `useAuth` hook
- Token 驗證期間顯示載入動畫
- 驗證通過後才渲染 dashboard 內容

### 3. API 模組更新

所有 API 模組已更新為使用集中式 API 實例，自動處理 token：

✅ **已更新的模組**：
- `src/lib/announcements.ts` - 公告管理
- `src/lib/items.ts` - 道具管理
- `src/lib/map_data.ts` - 地圖資料管理
- `src/lib/moderation.ts` - 玩家審核
- `src/lib/online_players.ts` - 線上玩家
- `src/lib/players.ts` - 玩家管理
- `src/lib/redemption.ts` - 兌換碼管理
- `src/lib/resources.ts` - 玩家資源管理
- `src/lib/shop.ts` - 商城管理
- `src/lib/support.ts` - 客服工單

**改進內容**：
- 移除重複的 `getCookie()` 函數
- 移除手動添加 Authorization header 的程式碼
- 簡化錯誤處理邏輯
- 程式碼更簡潔易維護

### 4. 工作流程

```
1. 使用者訪問 Dashboard 頁面
   ↓
2. useAuth Hook 執行
   ↓
3. 檢查是否存在 token
   ├─ 無 token → 重導向到登入頁 (/)
   └─ 有 token → 繼續
   ↓
4. 呼叫 /auth/token/status API 驗證 token
   ├─ VALID → 允許訪問，顯示頁面內容
   ├─ EXPIRED → 清除 token，重導向到登入頁
   └─ INVALID → 清除 token，重導向到登入頁
   ↓
5. 使用者操作，發送 API 請求
   ↓
6. API 攔截器自動添加 Authorization header
   ↓
7. 如果收到 401 錯誤
   ↓
8. 自動清除 token 並重導向到登入頁
```

## 使用方式

### 在頁面中使用身份驗證

```typescript
'use client';
import { useAuth } from '@/lib/useAuth';

export default function MyPage() {
  const { token, email, isChecking } = useAuth();
  
  if (isChecking) {
    return <div>驗證中...</div>;
  }
  
  return (
    <div>
      歡迎, {email}
    </div>
  );
}
```

### 建立新的 API 模組

```typescript
import { createApiInstance } from './api';

const axiosInstance = createApiInstance("http://localhost:8080/your-endpoint");

export async function yourApiFunction() {
  try {
    // Token 會自動添加，無需手動處理
    const res = await axiosInstance.get('/data');
    return res.data;
  } catch (error) {
    // 401 錯誤會自動處理並重導向
    console.error("API call failed", error);
    throw error;
  }
}
```

## 技術特點

### ✅ 優點

1. **自動化**: 無需在每個 API 呼叫中手動處理 token
2. **集中管理**: 所有 API 請求統一處理，易於維護
3. **錯誤處理**: 自動捕獲 401 錯誤並處理
4. **使用者體驗**: 平滑的重導向，無需手動重新整理
5. **安全性**: Token 過期立即清除並登出
6. **可維護性**: 程式碼更簡潔，減少重複

### 🔒 安全機制

1. **雙重驗證**:
   - 頁面載入時主動驗證 token
   - API 請求失敗時被動驗證

2. **自動登出**:
   - Token 過期自動清除
   - 無效 token 自動清除
   - 401 錯誤自動清除

3. **無縫重導向**:
   - 自動返回登入頁面
   - 防止未授權訪問

## API 端點要求

後端需要實作以下 API：

```
GET /auth/token/status
Authorization: Bearer <token>

回應格式：
{
  "statusCode": 1,
  "data": {
    "status": "VALID" | "EXPIRED" | "INVALID",
    "message": "狀態說明"
  }
}
```

詳細規格請參考 `API-TOKEN-STATUS.md`

## 測試建議

### 測試場景

1. **正常登入**: 驗證可以正常訪問 Dashboard
2. **Token 過期**: 15分鐘後驗證是否自動登出
3. **無效 Token**: 修改 cookie 中的 token，驗證是否被擋下
4. **無 Token**: 清除 cookie，驗證是否重導向
5. **API 401**: 模擬 API 返回 401，驗證自動登出
6. **網路錯誤**: 驗證錯誤處理機制

### 測試步驟

```bash
# 1. 清除瀏覽器 Cookie
# 2. 訪問 http://localhost:3000/dashboard
# 預期: 自動重導向到 /

# 3. 正常登入
# 4. 訪問 http://localhost:3000/dashboard
# 預期: 正常顯示 Dashboard

# 5. 等待 Token 驗證完成（約1-2秒）
# 預期: 顯示完整頁面內容

# 6. 手動修改 Cookie 中的 token 為無效值
# 7. 重新整理頁面
# 預期: 自動重導向到 / (登入頁)
```

## 注意事項

1. **Token 時效**: 預設 15 分鐘，每次有效請求會自動刷新
2. **多標籤頁**: 一個標籤頁登出，其他標籤頁也會受影響
3. **效能考量**: Token 驗證僅在頁面載入時執行一次
4. **錯誤顯示**: 401 錯誤會在 console 顯示，方便除錯

## 故障排除

### 問題: 一直重導向到登入頁
- 檢查後端 `/auth/token/status` API 是否正常運作
- 檢查 token 格式是否正確（Bearer + 空格 + token）
- 檢查瀏覽器 console 的錯誤訊息

### 問題: Token 過期沒有自動登出
- 檢查 API 攔截器是否正確設定
- 檢查後端是否正確返回 401 狀態碼
- 檢查 useAuth hook 是否正確執行

### 問題: API 請求沒有帶 token
- 確認使用 `createApiInstance()` 建立 axios 實例
- 檢查 cookie 中是否有 token
- 檢查瀏覽器 Network 面板的請求 headers

## 後續改進建議

1. **Token 自動刷新**: 在 token 即將過期前自動刷新
2. **離線處理**: 網路斷線時的友善提示
3. **重試機制**: API 失敗時自動重試
4. **狀態持久化**: 使用 localStorage 備份登入狀態
5. **多重驗證**: 整合 2FA 等安全機制

## 版本資訊

- **實作日期**: 2025-01-10
- **適用版本**: Next.js 15+
- **相依套件**: axios, js-cookie, lucide-react
- **TypeScript**: 完整型別支援

---

## 相關文件

- [API Token Status 規格](./API-TOKEN-STATUS.md)
- [專案 README](./README.md)

