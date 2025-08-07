local QBCore = exports['qb-core']:GetCoreObject()
local Config = require('config')

-- State quản lý UI
local isUIOpen = false

-- Hàm load dữ liệu home features
local function loadHomeFeatures()
    SendNUIMessage({
        event = 'homeFeatures',
        data = Config.homeFeatures
    })
end

-- Hàm load dữ liệu shop coin
local function loadShopCoinData()
    SendNUIMessage({
        event = 'shopCoin',
        data = {
            itemlist = Config.itemShop,
            previewTime = Config.previewTime
        }
    })
end

-- Hàm load dữ liệu upgarage
local function loadUpgarageData()
    -- Lấy dữ liệu inventory từ server
    QBCore.Functions.TriggerCallback('dt-pausemenu:server:getUpgarageData', function(data)
        SendNUIMessage({
            event = 'upgarageData',
            data = data
        })
    end)
end

-- Hàm load dữ liệu shop car
local function loadShopCarData()
    -- Có thể lấy từ server hoặc config
    QBCore.Functions.TriggerCallback('dt-pausemenu:server:getShopCarData', function(data)
        SendNUIMessage({
            event = 'shopCar',
            data = data
        })
    end)
end

-- Hàm mở UI
local function openUI()
    if isUIOpen then return end
    
    isUIOpen = true
    SetNuiFocus(true, true)
    
    -- Gửi dữ liệu ban đầu cho UI
    SendNUIMessage({
        event = 'openData',
        data = {
            show = true
        }
    })
    
    -- Gửi status data
    SendNUIMessage({
        event = 'statusData',
        data = {
            openStatus = Config.openStatus
        }
    })
    
    -- Gửi coin data (lấy từ player data hoặc server)
    local PlayerData = QBCore.Functions.GetPlayerData()
    SendNUIMessage({
        event = 'coinData',
        data = {
            count = PlayerData.money['cash'] or 0,  -- hoặc coin currency khác
            prefix = Config.prefixCoin
        }
    })
    
    -- Load các dữ liệu khác
    loadHomeFeatures()
    loadShopCoinData()
    loadUpgarageData()
    loadShopCarData()
end

-- Hàm đóng UI
local function closeUI()
    if not isUIOpen then return end
    
    isUIOpen = false
    SetNuiFocus(false, false)
    
    SendNUIMessage({
        event = 'openData',
        data = {
            show = false
        }
    })
end

-- Export hàm để các script khác có thể gọi
exports('openUI', openUI)
exports('closeUI', closeUI)

-- Command để mở UI (có thể thay bằng key mapping)
RegisterCommand('pausemenu', function()
    openUI()
end, false)

-- Key mapping theo config
RegisterKeyMapping('pausemenu', 'Mở Pause Menu', 'keyboard', Config.hotKey or 'F11')

-- Callback để lấy dữ liệu home features
RegisterNUICallback('getHomeFeatures', function(data, cb)
    cb({
        status = 'ok',
        data = Config.homeFeatures
    })
end)

-- Callback để lấy dữ liệu QR code config
RegisterNUICallback('getQRConfig', function(data, cb)
    cb({
        status = 'ok',
        data = Config.qrCodeData
    })
end)

-- Callback để tạo QR code khi mua hàng
RegisterNUICallback('generateQRCode', function(data, cb)
    local item = data.item
    local price = data.price or Config.qrCodeData.defaultPrice
    
    -- Tạo random transaction code
    local chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    local transactionCode = ''
    for i = 1, 8 do
        local randomIndex = math.random(1, #chars)
        transactionCode = transactionCode .. string.sub(chars, randomIndex, randomIndex)
    end
    
    -- Tạo QR URL mẫu
    local qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' .. transactionCode
    
    cb({
        status = 'success',
        data = {
            transactionCode = transactionCode,
            qrUrl = qrUrl,
            price = price,
            countdown = Config.qrCodeData.countdown
        }
    })
end)

-- Callback để lấy dữ liệu car shop
RegisterNUICallback('getCarShopData', function(data, cb)
    cb({
        status = 'ok',
        data = Config.carShopData
    })
end)

-- Callback để mua xe
RegisterNUICallback('buyCar', function(data, cb)
    local carModel = data.model
    local carName = data.name
    -- Bỏ kiểm tra tiền, chỉ trả về thành công luôn
    cb({ status = 'success', message = 'Bạn đã mua xe ' .. carName })
    print('Bạn đã mua xe ' .. carName)
end)

-- Callback để lấy dữ liệu shop grid products
RegisterNUICallback('getShopGridProducts', function(data, cb)
    cb({
        status = 'ok',
        data = Config.shopGridProducts
    })
end)

-- Callback để lấy dữ liệu items shop (riêng cho ItemsShop component)
RegisterNUICallback('getItemsShopData', function(data, cb)
    cb({
        status = 'ok',
        data = Config.itemsShopData
    })
end)

-- Callback để mua item từ items shop
RegisterNUICallback('buyItemsShopItem', function(data, cb)
    local itemData = data.item
    local itemName = itemData.label or itemData.item
    
    -- Chỉ print ra thành công, không gọi server
    print('Đã mua thành công vật phẩm: ' .. itemName)
    cb({ 
        status = 'success', 
        message = 'Bạn đã mua thành công ' .. itemName 
    })
end)

-- Callback để lấy dữ liệu shop items (callback cũ cho ShopPage)
RegisterNUICallback('getShopItems', function(data, cb)
    cb({
        status = 'ok',
        data = Config.itemShop,
        previewTime = Config.previewTime
    })
end)

-- Callback để mua item
RegisterNUICallback('buyShopItem', function(data, cb)
    local itemData = data.item
    local quantity = data.quantity or 1
    
    -- Gọi server để xử lý mua hàng
    QBCore.Functions.TriggerCallback('dt-pausemenu:server:buyItem', function(result)
        cb(result)
    end, itemData, quantity)
end)

-- Callback để đóng UI từ NUI
RegisterNUICallback('closeMenu', function(data, cb)
    closeUI()
    cb('ok')
end)

-- Callback để xử lý các event từ home features
RegisterNUICallback('handleFeatureEvent', function(data, cb)
    local eventName = data.event
    
    if eventName == 'openCarShop' then
        -- Mở cửa hàng xe
        TriggerEvent('dt-pausemenu:client:openCarShop')
        cb({ status = 'success', message = 'Đã mở cửa hàng xe' })
    elseif eventName == 'openUpgrade' then
        -- Mở nâng cấp xe
        TriggerEvent('dt-pausemenu:client:openUpgrade')
        cb({ status = 'success', message = 'Đã mở garage' })
    elseif eventName == 'openShop' then
        -- Mở shop items
        TriggerEvent('dt-pausemenu:client:openShop')
        cb({ status = 'success', message = 'Đã mở shop' })
    elseif eventName == 'openCase' then
        -- Mở case
        TriggerEvent('dt-pausemenu:client:openCase')
        cb({ status = 'success', message = 'Đã mở case' })
    elseif eventName == 'openUpgarage' then
        -- Mở đập đồ
        TriggerEvent('dt-pausemenu:client:openUpgarage')
        cb({ status = 'success', message = 'Đã mở đập đồ' })
    elseif eventName == 'openSettings' then
        -- Mở cài đặt
        TriggerEvent('dt-pausemenu:client:openSettings')
        cb({ status = 'success', message = 'Đã mở cài đặt' })
    else
        cb({ status = 'error', message = 'Event không tồn tại' })
    end
end)

-- Event để mở UI từ server hoặc script khác
RegisterNetEvent('dt-pausemenu:client:openUI', function()
    openUI()
end)

-- Event để đóng UI
RegisterNetEvent('dt-pausemenu:client:closeUI', function()
    closeUI()
end)

-- Event để refresh dữ liệu khi có thay đổi
RegisterNetEvent('dt-pausemenu:client:refreshData', function(dataType)
    if not isUIOpen then return end
    
    if dataType == 'coin' or dataType == 'all' then
        local PlayerData = QBCore.Functions.GetPlayerData()
        SendNUIMessage({
            event = 'coinData',
            data = {
                count = PlayerData.money['cash'] or 0,
                prefix = Config.prefixCoin
            }
        })
    end
    
    if dataType == 'shopCoin' or dataType == 'all' then
        loadShopCoinData()
    end
    
    if dataType == 'upgarage' or dataType == 'all' then
        loadUpgarageData()
    end
    
    if dataType == 'shopCar' or dataType == 'all' then
        loadShopCarData()
    end
end)

-- Cleanup khi player disconnect
AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() == resourceName then
        closeUI()
    end
end)

-- Event khi player loaded để đảm bảo có dữ liệu
RegisterNetEvent('QBCore:Client:OnPlayerLoaded', function()
    -- Refresh player data khi loaded
end)