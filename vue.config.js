module.exports = {
    publicPath: process.env.FOR_WEB === 'true'
        ? 'app'
        : '',
    pluginOptions: {
        electronBuilder: {
            builderOptions: {
                productName: "Teachcomp",
                appId: "io.teachcomp.app",
                win: {
                    target: [
                        "nsis",
                    ],
                    icon: "resources/icons/icon.ico"
                },
                nsis: {
                    oneClick: false,
                    allowToChangeInstallationDirectory: true,
                },
                extraResources: [
                    'database/',
                    'store/'
                ],
                publish: ['github']
            },
            externals: ['knex', 'sqlite3'],
            nodeIntegration: true,
            mainProcessWatch: [
                'src/service/ipcMain.ts',
                'src/service/AutoUpdater',
                'src/service/ipcMainEvents',
                'src/service/linkEvents',
                'src/service/Settings',
                'src/service/GamesEvents',
                "src/helper",
            ],
        }
    },
    chainWebpack: config => {
        config.module
            .rule('i18n')
            .resourceQuery(/blockType=i18n/)
            .type('javascript/auto')
            .use('i18n')
            .loader('@intlify/vue-i18n-loader')
    }
}