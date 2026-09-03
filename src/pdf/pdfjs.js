import { getDocument, GlobalWorkerOptions, TextLayer } from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.mjs?url'
import 'pdfjs-dist/web/pdf_viewer.css'

GlobalWorkerOptions.workerSrc = pdfWorkerUrl

export { getDocument, TextLayer }
