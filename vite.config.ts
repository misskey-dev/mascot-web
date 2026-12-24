import { defineConfig, type Plugin } from 'vite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SHADER_DIR = 'lib/CubismWebFramework/Shaders/WebGL/';

// Cubism Web Frameworkが実行時にfetchするシェーダーを、開発時と同じパスでビルド成果物に含める
function cubismShaders(): Plugin {
	return {
		name: 'cubism-shaders',
		apply: 'build',
		generateBundle() {
			for (const file of fs.readdirSync(path.join(__dirname, SHADER_DIR))) {
				this.emitFile({
					type: 'asset',
					fileName: SHADER_DIR + file,
					source: fs.readFileSync(path.join(__dirname, SHADER_DIR, file)),
				});
			}
		},
	};
}

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [cubismShaders()],
	resolve: {
		alias: [{
			find: '@lib/',
			replacement: __dirname + '/lib/'
		}]
	},
	base: '/mascot-web/',
	publicDir: 'assets',
	build: {
		assetsDir: 'built'
	},
})
