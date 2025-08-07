fx_version 'cerulean'
lua54 'yes'
game 'gta5'
author 'D-TEAM AND BEESTUDIO'
description 'Script Pause Menu được viết bởi D-TEAM'
version '1.1'

shared_scripts {
    '@ox_lib/init.lua',
	'config.lua'
}

client_scripts {
	"client/*.lua",
}

server_scripts {
	"@mysql-async/lib/MySQL.lua",
	"server/*.lua",
}

ui_page 'web/build/index.html'

files {
	'web/build/index.html',
	'web/build/**/*',
}
