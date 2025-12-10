import { FFmpeg } from '@ffmpeg/ffmpeg'
import { fetchFile, toBlobURL } from '@ffmpeg/util'

const baseURL = 'https://unpkg.com/@ffmpeg/core-mt@0.12.6/dist/esm' // 多线程版本
// const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm' // 单线程版本

const ffmpeg = new FFmpeg()

async function transcode() {
  ffmpeg.on('log', (log) => {
    // 控制台输出
    console.log(log.message)
  })
  ffmpeg.on('progress', ({ progress }) => {
    // 处理进度
    console.log(progress)
  })
  // 加载资源文件
  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    workerURL: await toBlobURL(`${baseURL}/ffmpeg-core.worker.js`, 'text/javascript')
  })

  await ffmpeg.writeFile('test.avi', await fetchFile(视频地址))
  await ffmpeg.exec(['-i', 'test.avi', 'test.mp4'])

  const data = await ffmpeg.readFile('test.mp4')
  const output = URL.createObjectURL(new Blob([(data as Uint8Array).buffer], { type: 'video/mp4' }))

  console.log(output)
}