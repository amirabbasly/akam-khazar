import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const db = new PrismaClient();
async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 12) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters)');
  const existing = await db.user.findUnique({where:{email}});
  if (existing) throw new Error('User already exists; no changes made');
  await db.user.create({data:{name:process.env.ADMIN_NAME || 'مدیر سیستم',email,password:await bcrypt.hash(password,12),role:'ADMIN'}});
  console.log('Administrator created');
}
main().catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>db.$disconnect());
