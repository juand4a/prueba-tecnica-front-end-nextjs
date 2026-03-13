import { NextApiRequest, NextApiResponse } from "next";
import multer from 'multer';
import { createRouter } from 'next-connect';
import path from 'path';
import fs from 'fs'
import { error } from "console";

const uploadDir = path.join(process.cwd(), 'public/upload');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
}
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/upload')
    },
    fileNanem: (req, file, cb) => {
        const uniqueS = Date.now() + '-' + Math.round(Math.random() * 1e3)
        cb(null, uniqueS + '-' + file.originalname)
    }
})
const upload = multer({
    storage,
    limits: {
        filesize: 5 * 1024 * 1024
    }
})

const router = createRouter<NextApiRequest, NextApiResponse>();

router.use(upload.single('file'));
router.post((req: any, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "no se subio ningun archivo" })
    }
    return res.status(200).json({
        message: 'archivo guardado correctamente',
        filename: req.file.filename
    })
})

export default router.handler({
    onError: (err: any, req, res) => {
        res.status(500).json({ error: err.message })
    }
})
export const config = {
    api: {
        bodyParser: false
    }
}