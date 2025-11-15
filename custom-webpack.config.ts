const dotenv = require('dotenv');
const webpack = require('webpack');
const webpackObfuscator = require('webpack-obfuscator');
const env = dotenv.config().parsed || {};
module.exports = {
    plugins : [
        new webpack.DefinePlugin({
            'process-env': JSON.stringify(env)
        }),
    ]
}