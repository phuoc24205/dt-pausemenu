QBCore = exports['qb-core']:GetCoreObject()

return {
    -- MAIN
    prefixCoin = 'COIN', -- ĐƠN VỊ COIN
    openStatus = {
        carshop = true,
        upgarage = false,
        shopitem = true,
    },

    hotKey = 'F11', -- NÚT TẮT MỞ MENU

    -- ĐẬP ĐỒ
    upgarageTime = 20000, -- THỜI GIAN ĐẬP ĐỒ
    maxSlotupgarage = 10, -- SLOT TỐI ĐA 

    upgarageItem = { -- CHECK ITEMS TRONG NGƯỜI
        {item = 'black_money'},
        {item = 'lockpick'},
    },

    upgarageRandom = { -- RANDOM ĐẬP ĐỒ
        ['lockpick'] = { -- TÊN ITEM 
            oldTier = nil, -- TÊN ITEM CŨ NẾU KHÔNG MUỐN VỀ CẤP CŨ THÌ ĐỂ nil
            nextTier = 'bo_pha_khoa', -- TÊN ITEM MỚI
            returnToOld = false, -- NẾU ĐẶT LÀ true THÌ SẼ VỀ CẤP CŨ false THÌ SẼ GIỮ NGUYÊN NẾU THẤT BẠI
        },
    },

    -- SHOP COIN
    previewTime = 30000,
    itemShop = {
        { 
            item = 'bes_trasua',
            label = 'Trà Sữa',
            desc = 'Cập nhật mới',
            price = 500000,
            limit = 100,
            features = {'X1 BATTLE PASS FREIUM', 'X2 DAILY REWARD PREEMIUM', 'X3 DAILY REWARD FREIUM'},
            review = true,
            citizen = false
        },
        { 
            item = 'gift_code',
            label = 'Gift Code VIP',
            desc = 'Ưu đãi hot',
            price = 350000,
            limit = 50,
            features = {'X1 GIFT CODE', 'X2 VOUCHER'},
            review = false,
            citizen = false
        },
        { 
            item = 'skin_special',
            label = 'Skin Đặc Biệt',
            desc = 'Bán chạy',
            price = 250000,
            limit = 20,
            features = {'X1 SKIN ĐẶC BIỆT'},
            review = true,
            citizen = false
        },
        { 
            item = 'pet_vip',
            label = 'Pet VIP',
            desc = 'Mới ra mắt',
            price = 150000,
            limit = 30,
            features = {'X1 PET VIP', 'X2 COUPON'},
            review = true,
            citizen = false
        },
    },

    -- QR CODE DATA cho thanh toán
    qrCodeData = {
        enabled = true, -- Bật/tắt hệ thống QR
        countdown = 20, -- Thời gian đếm ngược (giây)
        defaultPrice = 500000, -- Giá mặc định khi chưa có dữ liệu
        loadingText = 'Đang tạo mã QR...',
        generateRandomCode = true -- Có tạo random code không
    },

    -- HOME PAGE FEATURES
    homeFeatures = {
        { desc = "Cửa hàng xe", title = "MUA XE", img = "/img/car.png", event = "openCarShop" },
        { desc = "Nâng cấp xe", title = "GARAGE", img = "/img/noimg.png", event = "openUpgrade" },
        { desc = "Mua vật phẩm", title = "SHOP ITEMS", img = "/img/shop.png", event = "openShop" },
        { desc = "Mở hòm", title = "OPEN CASE", img = "/img/balo.png", event = "openCase" },
        { desc = "Đập đồ", title = "ĐẬP ĐỒ", img = "/img/noimg.png", event = "openUpgarage" },
        { desc = "Cài đặt", title = "SETTINGS", img = "/img/noimg.png", event = "openSettings" },
    },

    -- SHOP GRID PRODUCTS
    shopGridProducts = {
        {
            title = "Cửa hàng vật phẩm",
            desc = "Vật phẩm hàng hiệu",
            type = "ItemsShop",
            img = "/img/shop.png",
            enabled = true
        },
        {
            title = "Cửa hàng xe",
            desc = "Xế hộp xịn",
            type = "CarsShop",
            img = "/img/car.png",
            enabled = true
        },
        {
            title = "Thử vận may mắn",
            desc = "Mở hồm may mắn",
            type = "OpenCase",
            img = "/img/balo.png",
            enabled = true
        },
        {
            title = "Đập đồ",
            desc = "Nâng cấp trang bị",
            type = "Upgarage",
            img = "/img/noimg.png",
            enabled = false,
            reason = "TÍNH NĂNG ĐANG BẢO TRÌ"
        },
    },

    -- CAR SHOP DATA
    carShopData = {
        featured = {
            name = 'LAMBORGHINI AVENTADOR',
            model = 'aventador',
            price = 2000000,
            img = '/img/car.png',
            description = 'Siêu xe Lamborghini Aventador với động cơ V12 mạnh mẽ, tốc độ tối đa 350km/h, thiết kế thể thao sang trọng, trải nghiệm đỉnh cao cho mọi tay lái.'
        },
        vehicles = {
            {
                name = 'FERRARI F40',
                model = 'f40',
                price = 2000000,
                img = '/img/car.png',
                category = 'supercar'
            },
            {
                name = 'BUGATTI CHIRON',
                model = 'chiron',
                price = 3500000,
                img = '/img/car.png',
                category = 'hypercar'
            },
            {
                name = 'MCLAREN 720S',
                model = 'mclaren720s',
                price = 1500000,
                img = '/img/car.png',
                category = 'supercar'
            },
            {
                name = 'KOENIGSEGG REGERA',
                model = 'regera',
                price = 5000000,
                img = '/img/car.png',
                category = 'hypercar'
            },
            {
                name = 'PORSCHE 911 GT3',
                model = 'porsche911gt3',
                price = 800000,
                img = '/img/car.png',
                category = 'sports'
            },
            {
                name = 'AUDI R8 V10',
                model = 'audir8',
                price = 1200000,
                img = '/img/car.png',
                category = 'supercar'
            }
        }
    },

    -- OPEN CASE
    caseData = {
        {
            id = 1,
            title = 'HÒM SÚNG CLASSIC',
            price = 50000,
            img = 'https://w7.pngwing.com/pngs/659/548/png-transparent-cs-go-weapon-case-thumbnail.png',
            items = {
                { item = 'weapon_ak47', label = 'AK-47 | Redline', img = 'https://cdn.pixabay.com/photo/2012/04/12/19/44/rifle-30349_640.png', rarity = 'rare', chance = 50 },
                { item = 'weapon_m4a1', label = 'M4A4 | Howl', img = 'https://dl.dir.freefiremobile.com/common/web_event/official2.ff.garena.all/20246/81450ab1610a142e2987192ca34d52d7.png', rarity = 'legendary', chance = 30 },
                { item = 'weapon_awp', label = 'AWP | Dragon Lore', img = 'https://png.pngtree.com/png-clipart/20190905/original/pngtree-beautiful-cartoon-pistol-illustration-png-image_4542950.jpg', rarity = 'epic', chance = 20 },
            }
        },
        {
            id = 2,
            title = 'HÒM DAO HIẾM',
            price = 100000,
            img = 'https://w7.pngwing.com/pngs/659/548/png-transparent-cs-go-weapon-case-thumbnail.png',
            items = {
                { item = 'weapon_knife_karambit', label = 'Karambit | Fade', img = 'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_knife_karambit_aa_fade_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png', rarity = 'legendary', chance = 40 },
                { item = 'weapon_knife_butterfly', label = 'Butterfly Knife | Tiger Tooth', img = 'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_knife_butterfly_an_tiger_orange_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png', rarity = 'epic', chance = 35 },
                { item = 'weapon_knife_bayonet', label = 'Bayonet | Doppler', img = 'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_bayonet_am_marble_fade_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png', rarity = 'rare', chance = 25 },
            }
        },
        {
            id = 3,
            title = 'HÒM VIP PREMIUM',
            price = 200000,
            img = 'https://w7.pngwing.com/pngs/659/548/png-transparent-cs-go-weapon-case-thumbnail.png',
            items = {
                { item = 'weapon_ak47_fire', label = 'AK-47 | Fire Serpent', img = 'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_ak47_cu_ak47_fire_serpent_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png', rarity = 'legendary', chance = 45 },
                { item = 'weapon_m4a1_knight', label = 'M4A1-S | Knight', img = 'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_m4a1_silencer_an_knight_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png', rarity = 'epic', chance = 30 },
                { item = 'weapon_glock_fade', label = 'Glock-18 | Fade', img = 'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_glock_aa_fade_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png', rarity = 'rare', chance = 25 },
            }
        },
        {
            id = 4,
            title = 'HÒM SIÊU HIẾM',
            price = 500000,
            img = 'https://cdn.cloudflare.steamstatic.com/apps/csgo/images/case/case_icon_community04.png',
            items = {
                { item = 'weapon_awp_medusa', label = 'AWP | Medusa', img = 'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_awp_cu_medusa_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png', rarity = 'legendary', chance = 20 },
                { item = 'weapon_ak47_case', label = 'AK-47 | Case Hardened', img = 'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_ak47_aq_ak47_case_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png', rarity = 'epic', chance = 30 },
                { item = 'weapon_m4a4_asiimov', label = 'M4A4 | Asiimov', img = 'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/default_generated/weapon_m4a1_cu_m4_asimov_light_large.af03179f3d43ff55b0c3d114c537eac77abdb6cf.png', rarity = 'rare', chance = 50 },
            }
        }
    },

    -- ITEMS SHOP DATA (riêng cho ItemsShop component)
    itemsShopData = {
        features = {
            item = 'summer_package',
            label = 'GÓI VẬT PHẨM MÙA HÈ',
            description = 'Gói vật phẩm đặc biệt mùa hè với nhiều phần thưởng hấp dẫn',
            price = 500,
            img = '/img/balo.png'
        },
        items = {
            {
                item = 'lockpick_advanced',
                label = 'LOCKPICK NÂNG CAO',
                description = 'Dụng cụ mở khóa chuyên nghiệp',
                price = 200,
                img = '/img/noimg.png'
            },
            {
                item = 'phone_upgrade',
                label = 'NÂNG CẤP ĐIỆN THOẠI',
                description = 'Kit nâng cấp điện thoại',
                price = 350,
                img = '/img/noimg.png'
            },
            {
                item = 'repair_kit',
                label = 'BỘ SỬA CHỮA',
                description = 'Bộ dụng cụ sửa chữa đa năng',
                price = 150,
                img = '/img/noimg.png'
            },
            {
                item = 'energy_drink',
                label = 'NƯỚC TĂNG LỰC',
                description = 'Nước uống tăng năng lượng',
                price = 500,
                img = '/img/noimg.png'
            },
            {
                item = 'first_aid',
                label = 'BỘ CẤP CỨU',
                description = 'Bộ sơ cứu y tế',
                price = 100,
                img = '/img/noimg.png'
            }
        },
        refreshTime = 600, -- 10 phút
        previewTime = 20 -- 20 giây
    }
}