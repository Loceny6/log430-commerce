/* eslint-disable @typescript-eslint/no-explicit-any */
import {Request, Response} from 'express'
import {generateSalesReport} from '../services/report.service.ts'
import {successResponse, errorResponse} from '../utils/api-response.utils.ts'

export const getSalesReport = async (req: Request, res: Response) => {
    const {start, end} = req.query
    const path = req.originalUrl
    if (!start || !end) {
        return res.status(400).json(errorResponse(path, 'Les paramètres `start` et `end` sont requis.', 400))
    }
    try {
        const startDate = new Date(start as string)
        const endDate = new Date(end as string)
        endDate.setDate(endDate.getDate() + 1)
        endDate.setMilliseconds(endDate.getMilliseconds() - 1)
        const report = await generateSalesReport(startDate, endDate)
        return res.status(200).json(successResponse(report, path, 'Rapport généré avec succès'))
    } catch (error: any) {
        return res.status(500).json(errorResponse(path, 'Erreur serveur', 500, error.message))
    }
}
