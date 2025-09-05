/**
 * Author: Johnny Strømø
 * Date 14.05.2024
 * Purpose: This Webpack configuration file sets up the environment for bundling JavaScript applications,
 * especially handling different types of files and optimizing the build for development and production environments.
 * It includes loaders for CSS, image files, and supports both development and production optimizations.
 */

const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const webpack = require('webpack');

module.exports = {
    // Entry point for the application
    entry: './config/src/index.js',

    // Output configuration for the bundled files
    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist')
    },

    // Module rules for handling different file types
    module: {
        rules: [
            {
                test: /\.js$/, // Handling JavaScript files
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader', // Transpiling JavaScript using babel
                    options: {
                        presets: ['@babel/preset-env']
                    }
                }
            },
            {
                test: /\.css$/, // Handling CSS files
                use: [
                    MiniCssExtractPlugin.loader, // Extract CSS into separate files
                    'css-loader' // Resolves CSS imports
                ]
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/, // Handling image files
                use: [
                    'file-loader' // Loads image files
                ]
            }
        ]
    },

    // Plugins for extending build features
    plugins: [
        new CleanWebpackPlugin(), // Cleans the output directory before each build
        new MiniCssExtractPlugin({ // Extracts CSS into separate files to enhance caching
            filename: '[name].css'
        }),
        new HtmlWebpackPlugin({ // Generates an HTML file from a template
            template: './config/src/index.html'
        }),
        new webpack.HotModuleReplacementPlugin() // Enables hot module replacement if configured in devServer
    ],

    // Development server configuration
    devServer: {
        static: {
            directory: path.join(__dirname, 'dist'),
        },
        compress: true, // Enables gzip compression for everything served
        port: 9000, // Port to run the server on
        hot: true // Enables hot reloading when changes are made
    }
};
