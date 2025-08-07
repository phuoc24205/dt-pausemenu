local QBCore = exports['qb-core']:GetCoreObject()
local Config = require('config')

-- Callback kiểm tra tiền
QBCore.Functions.CreateCallback('dt-pausemenu:server:checkMoney', function(source, cb, amount)
    local Player = QBCore.Functions.GetPlayer(source)
    if not Player then
        cb(false)
        return
    end
    
    local playerMoney = Player.PlayerData.money['cash'] or 0
    cb(playerMoney >= amount)
end)

-- Callback mở hòm
QBCore.Functions.CreateCallback('dt-pausemenu:server:openCase', function(source, cb, caseId)
    local Player = QBCore.Functions.GetPlayer(source)
    if not Player then
        cb({ status = 'error', message = 'Không tìm thấy người chơi!' })
        return
    end
    
    -- Tìm dữ liệu hòm
    local caseData = nil
    for _, case in ipairs(Config.caseData) do
        if case.id == caseId then
            caseData = case
            break
        end
    end
    
    if not caseData then
        cb({ status = 'error', message = 'Không tìm thấy hòm!' })
        return
    end
    

    
    -- Random item dựa trên tỷ lệ
    local totalChance = 0
    for _, item in ipairs(caseData.items) do
        totalChance = totalChance + item.chance
    end
    
    local randomValue = math.random(1, totalChance)
    local currentChance = 0
    local winItem = nil
    local winIndex = 1
    
    for index, item in ipairs(caseData.items) do
        currentChance = currentChance + item.chance
        if randomValue <= currentChance then
            winItem = item
            winIndex = index
            break
        end
    end
    
    if winItem then
        -- Thêm item vào inventory
        Player.Functions.AddItem(winItem.item, 1)
        
        -- Log để debug
        print(string.format('[OPEN CASE] Player %s opened case %d and won %s (index: %d)', 
            Player.PlayerData.name, caseId, winItem.label, winIndex))
        
        cb({
            status = 'success',
            winItem = winItem,
            winIndex = winIndex
        })
    else
        cb({ status = 'error', message = 'Lỗi khi random item!' })
    end
end)
