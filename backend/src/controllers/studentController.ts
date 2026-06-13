import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function createStudent(req: Request, res: Response) {
  try {
    const { nisn, name, klass, birthdate } = req.body;
    if (!nisn || !name) return res.status(400).json({ error: 'nisn & name required' });

    const s = await prisma.student.create({ data: { nisn, name, klass: klass || 'Unknown', birthdate: birthdate ? new Date(birthdate) : undefined } });
    return res.json(s);
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: err?.message || 'Server error' });
  }
}

export async function listStudents(req: Request, res: Response) {
  try {
    const students = await prisma.student.findMany({ orderBy: { createdAt: 'desc' } });
    return res.json(students);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}

export async function getStudent(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const s = await prisma.student.findUnique({ where: { id } });
    if (!s) return res.status(404).json({ error: 'Not found' });
    return res.json(s);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}

export async function updateStudent(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { name, klass, birthdate } = req.body;
    const s = await prisma.student.update({ where: { id }, data: { name, klass, birthdate: birthdate ? new Date(birthdate) : undefined } });
    return res.json(s);
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: err?.message || 'Server error' });
  }
}

export async function deleteStudent(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await prisma.student.delete({ where: { id } });
    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}
