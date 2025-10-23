import * as webpack from 'webpack';
import * as dotenv from 'dotenv';

dotenv.config(); // Load .env file

export default {
    plugins: [
        new webpack.DefinePlugin({
            'process.env': JSON.stringify(process.env)
        })
    ]
} as webpack.Configuration;