import { categoryProps } from './categoryTypes'

export class CategoryRepo {
    private entities: any

    constructor(entities: any) {
        this.entities = entities
    }

    public async createCategory(categoryProps: categoryProps) {
        const CategoryEntity = this.entities.Category
        return await CategoryEntity.create({ categoryName: categoryProps.categoryName, type: categoryProps.type }).save()
    }

    // public async getCategories() {
    //     const CategoryEntity = this.entities.Category
    //     return await CategoryEntity.find()
    // }

    // public async getCategoryById(id: any) {
    //     const CategoryEntity = this.entities.Category
    //     return await CategoryEntity.findOne({where: {id: id}})
    // }

    // public async deleteCategory(id: any) {
    //     const CategoryEntity = this.entities.Category
    //     return await CategoryEntity.delete({id: id})
    // }

    // public async updateCategory(id: any, newProps: typeProps) {
    //     const CategoryEntity = this.entities.Category
    //     return await CategoryEntity.update({id: id}, newProps)
    // }
}