local Config = require('config')

-- Lấy dữ liệu hòm từ config
RegisterNUICallback('getCaseData', function(data, cb)
    cb({
        status = 'ok',
        data = Config.caseData
    })
end)

-- Xử lý mở hòm
RegisterNUICallback('openCase', function(data, cb)
    local caseId = data.caseId
    local caseData = nil
    
    -- Tìm dữ liệu hòm theo ID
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
    
    -- Gọi server để random item (bỏ kiểm tra tiền)
    QBCore.Functions.TriggerCallback('dt-pausemenu:server:openCase', function(result)
        if result.status == 'success' then
            cb({
                status = 'success',
                winItem = result.winItem,
                winIndex = result.winIndex
            })
        else
            cb({ status = 'error', message = result.message })
        end
    end, caseId)
end)