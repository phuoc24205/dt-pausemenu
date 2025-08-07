-- Ví dụ về cách sử dụng dt-pausemenu từ script khác

-- 1. Mở UI từ script khác
exports['dt-pausemenu']:openUI()

-- 2. Đóng UI từ script khác  
exports['dt-pausemenu']:closeUI()

-- 3. Mở UI thông qua event
TriggerEvent('dt-pausemenu:client:openUI')

-- 4. Refresh dữ liệu khi có thay đổi
TriggerEvent('dt-pausemenu:client:refreshData', 'coin') -- refresh coin data
TriggerEvent('dt-pausemenu:client:refreshData', 'all')  -- refresh all data

-- 5. Từ server, trigger refresh cho player cụ thể
TriggerClientEvent('dt-pausemenu:client:refreshData', playerId, 'shopCar')

-- 6. Từ server, refresh cho tất cả players
exports['dt-pausemenu']:RefreshAllPlayersData('upgarage')

-- 7. Command để test
RegisterCommand('testmenu', function()
    exports['dt-pausemenu']:openUI()
end, false)

-- 8. Key mapping để mở menu
RegisterKeyMapping('testmenu', 'Test Pause Menu', 'keyboard', 'F10')

-- 9. Event khi player join để mở welcome menu (ví dụ)
RegisterNetEvent('QBCore:Client:OnPlayerLoaded', function()
    -- Có thể mở menu chào mừng ở đây
    Wait(5000) -- Đợi 5 giây
    exports['dt-pausemenu']:openUI()
end)
