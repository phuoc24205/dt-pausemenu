local QBCore = exports['qb-core']:GetCoreObject()
local Config = require('config')

-- Callback để lấy dữ liệu upgarage
QBCore.Functions.CreateCallback('dt-pausemenu:server:getUpgarageData', function(source, cb)
    local Player = QBCore.Functions.GetPlayer(source)
    if not Player then
        cb({
            inventory = {},
            upgrade = {},
            curitem = {},
            maxslot = Config.maxSlotupgarage or 10
        })
        return
    end
    
    -- Lấy items từ inventory của player
    local inventory = {}
    local playerItems = Player.PlayerData.items or {}
    
    -- Lọc các items có thể upgrade theo config
    for slot, item in pairs(playerItems) do
        if item and item.name then
            -- Kiểm tra xem item có trong danh sách upgarage không
            for _, configItem in ipairs(Config.upgarageItem) do
                if item.name == configItem.item then
                    inventory[tostring(slot)] = {
                        metadata = item.metadata or {},
                        slot = slot,
                        label = item.label or item.name,
                        stack = true,
                        close = false,
                        name = item.name,
                        weight = item.weight or 1,
                        count = item.amount or 1,
                    }
                    break
                end
            end
        end
    end
    
    cb({
        inventory = inventory,
        upgrade = {}, -- Có thể thêm logic upgrade items ở đây
        curitem = {},
        maxslot = Config.maxSlotupgarage or 10
    })
end)

-- Callback để mua xe
QBCore.Functions.CreateCallback('dt-pausemenu:server:buyCar', function(source, cb, carModel, carName, price)
    -- Code mẫu: luôn trả về thành công, không kiểm tra tiền
    cb({status = 'success', message = 'Bạn đã mua xe ' .. carName})
end)

-- Callback để lấy dữ liệu shop car (có thể customize theo server)
QBCore.Functions.CreateCallback('dt-pausemenu:server:getShopCarData', function(source, cb)
    -- Ví dụ dữ liệu shop car - có thể lấy từ database
    local carData = {
        CarData = {
            ['sultan'] = {
                SubInfo = 'Xe sedan hiệu suất cao với động cơ mạnh mẽ và thiết kế thể thao.',
                CarInfo = {
                    ['trunk'] = {
                        Info = 'Cốp 50KG'
                    },
                    ['body'] = {
                        Info = 'Giáp Xe 60'
                    },
                },
                Specifi = {
                    ['Specifi1'] = {
                        SpecifiTitle = 'Tốc Độ',
                        SpecififSub = '200KM/H',
                        SpecififPercent = 85,
                    },
                    ['Specifi2'] = {
                        SpecifiTitle = 'Phanh',
                        SpecififSub = 'Tốt',
                        SpecififPercent = 78,
                    },
                    ['Specifi3'] = {
                        SpecifiTitle = 'Gia Tốc',
                        SpecififSub = 'Cao',
                        SpecififPercent = 82,
                    },
                },
                Color = {
                    ['blue'] = {
                        Data = 'blue',
                        Color = '#42C0ED',
                    },
                    ['white'] = {
                        Data = 'white',
                        Color = '#FFFFFF',
                    },
                    ['black'] = {
                        Data = 'black',
                        Color = '#000000',
                    },
                    ['red'] = {
                        Data = 'red',
                        Color = '#FF0000',
                    },
                },
                Price = 150000,
                CarLabel = 'Sultan RS',
                CurBuy = 5,
                Limit = 50,
                UrlImg = 'https://example.com/sultan.jpg' -- URL hình ảnh xe
            },
            ['elegy'] = {
                SubInfo = 'Xe thể thao với thiết kế aerodynamic và động cơ tăng áp.',
                CarInfo = {
                    ['trunk'] = {
                        Info = 'Cốp 45KG'
                    },
                    ['body'] = {
                        Info = 'Giáp Xe 55'
                    },
                },
                Specifi = {
                    ['Specifi1'] = {
                        SpecifiTitle = 'Tốc Độ',
                        SpecififSub = '220KM/H',
                        SpecififPercent = 92,
                    },
                    ['Specifi2'] = {
                        SpecifiTitle = 'Phanh',
                        SpecififSub = 'Xuất Sắc',
                        SpecififPercent = 88,
                    },
                    ['Specifi3'] = {
                        SpecifiTitle = 'Gia Tốc',
                        SpecififSub = 'Rất Cao',
                        SpecififPercent = 95,
                    },
                },
                Color = {
                    ['blue'] = {
                        Data = 'blue',
                        Color = '#42C0ED',
                    },
                    ['white'] = {
                        Data = 'white',
                        Color = '#FFFFFF',
                    },
                    ['yellow'] = {
                        Data = 'yellow',
                        Color = '#FFEC4D',
                    },
                },
                Price = 250000,
                CarLabel = 'Elegy RH8',
                CurBuy = 12,
                Limit = 30,
                UrlImg = 'https://example.com/elegy.jpg'
            }
        }
    }
    
    cb(carData)
end)

-- Callback để mua item từ items shop (riêng cho ItemsShop component)
QBCore.Functions.CreateCallback('dt-pausemenu:server:buyItemsShopItem', function(source, cb, itemData, quantity)
    -- Code mẫu: luôn trả về thành công, không kiểm tra tiền, không kiểm tra item
    cb({ 
        status = 'success', 
        message = 'Mua thành công ' .. (itemData.label or itemData.item) .. ' x' .. quantity,
        qrContent = 'Thanh toán ' .. (itemData.label or itemData.item) .. ' - ' .. (itemData.price * quantity) .. 'Đ'
    })
end)

-- Callback để mua item từ shop (callback cũ)
QBCore.Functions.CreateCallback('dt-pausemenu:server:buyItem', function(source, cb, itemData, quantity)
    -- Code mẫu: luôn trả về thành công, không kiểm tra tiền, không kiểm tra item
    cb({ 
        status = 'success', 
        message = 'Mua thành công x' .. quantity,
        qrContent = 'Thanh toán - ' .. quantity .. 'Đ'
    })
end)

-- Event để refresh data cho client khi có thay đổi
RegisterNetEvent('dt-pausemenu:server:refreshClientData', function(playerId, dataType)
    if playerId and dataType then
        TriggerClientEvent('dt-pausemenu:client:refreshData', playerId, dataType)
    end
end)

-- Hàm tiện ích để trigger refresh cho tất cả players
function RefreshAllPlayersData(dataType)
    TriggerClientEvent('dt-pausemenu:client:refreshData', -1, dataType)
end

-- Export function để các script khác có thể sử dụng
exports('RefreshAllPlayersData', RefreshAllPlayersData)
