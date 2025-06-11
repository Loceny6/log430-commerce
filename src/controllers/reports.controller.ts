import { Request, Response } from 'express'
import { generateSalesReport } from '@/lib/services/report.service'

export const  getSalesReport= async (req: Request, res: Response) => {
    const { start, end } = req.query

    if (!start || !end) {
        return res.status(400).json({
            status: 400,
            message: 'Les paramètres `start` et `end` sont requis.',
        })
    }

    try {
        const startDate = new Date(start as string)
        const endDate = new Date(end as string)
        endDate.setDate(endDate.getDate() + 1)
        endDate.setMilliseconds(endDate.getMilliseconds() - 1)
        const report = await generateSalesReport(startDate,endDate)

        return res.status(200).json({
            status: 200,
            message: 'Rapport généré avec succès',
            data: report,
            timestamp: new Date().toISOString(),
            path: req.originalUrl,
        })
    } catch (error: any) {
        return res.status(500).json({
            status: 500,
            message: 'Erreur serveur',
            error: error.message,
            timestamp: new Date().toISOString(),
            path: req.originalUrl,
        })
    }
}
