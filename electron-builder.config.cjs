const isWindows = process.platform === 'win32';

module.exports = {
    appId: 'com.assassin321.clashbox',
    productName: 'ClashBox',
    asar: true,
    electronLanguages: ['en-US', 'zh-CN', 'ru'],
    directories: {
        output: 'out',
    },
    files: [
        'dist/**/*',
        'package.json',
    ],
    extraResources: [
        {
            from: isWindows ? 'src-go/px.exe' : 'src-go/px',
            to: isWindows ? 'px.exe' : 'px',
        },
        {
            from: 'public/tray.png',
            to: 'tray.png',
        },
    ],
    protocols: [
        {
            name: 'ClashBox Protocol',
            schemes: ['clashbox'],
        },
    ],
    electronFuses: {
        resetAdHocDarwinSignature: process.platform === 'darwin'
            && (process.env.ARCH ?? process.arch) === 'arm64',
        runAsNode: false,
        enableCookieEncryption: true,
        enableNodeOptionsEnvironmentVariable: false,
        enableNodeCliInspectArguments: false,
        enableEmbeddedAsarIntegrityValidation: true,
        onlyLoadAppFromAsar: true,
    },
    win: {
        icon: 'build/appicon.ico',
        target: ['nsis', 'zip'],
        artifactName: 'ClashBox-v${version}-windows-${arch}.${ext}',
    },
    nsis: {
        artifactName: 'ClashBox-v${version}-windows-${arch}-setup.${ext}',
        oneClick: false,
        allowToChangeInstallationDirectory: true,
    },
    mac: {
        icon: 'build/appicon.icns',
        target: ['dmg'],
        artifactName: 'ClashBox-v${version}-macos-${arch}.${ext}',
        extendInfo: {
            LSMinimumSystemVersion: '11.0',
        },
    },
    dmg: {
        title: 'ClashBox-${arch}',
    },
    linux: {
        icon: 'build/appicon.png',
        category: 'Network',
        maintainer: 'assassin321 <127644738+assassin321@users.noreply.github.com>',
        target: ['deb', 'rpm', 'pacman'],
        artifactName: 'ClashBox-v${version}-linux-${arch}.${ext}',
    },
    deb: {
        mimeTypes: ['x-scheme-handler/clashbox'],
    },
    rpm: {
        vendor: 'assassin321',
        compression: 'gzip',
    },
    pacman: {
        mimeTypes: ['x-scheme-handler/clashbox'],
    },
};