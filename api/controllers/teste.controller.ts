import type { Request, Response } from "express";
import { testeService } from '../services/teste.service.ts';

export async function teste(req: Request, res: Response) {
  try {
    const data = await testeService();
    res.send(data);
  } catch (e) {
    console.debug(e);
    res.sendStatus(500); // 418 🍵
  }
}
