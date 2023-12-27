import type { NextApiRequest, NextApiResponse } from 'next'

export default async function logsignup(
  req: NextApiRequest,
  res: NextApiResponse
) {

    return res.status(200).json({ message: req.previewData })

    res.end()
}