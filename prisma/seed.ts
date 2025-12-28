import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // 检查是否已有分类数据
  const existingCategories = await prisma.category.count()
  
  if (existingCategories === 0) {
    console.log('正在创建默认分类...')
    
    await prisma.category.createMany({
      data: [
        { name: '工作', color: '#3B82F6', order: 1, isDefault: false },
        { name: '学习', color: '#10B981', order: 2, isDefault: false },
        { name: '生活', color: '#F59E0B', order: 3, isDefault: false },
        { name: '其他', color: '#6B7280', order: 4, isDefault: true },
      ],
    })
    
    console.log('默认分类创建完成！')
  } else {
    console.log('分类数据已存在，跳过创建。')
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })