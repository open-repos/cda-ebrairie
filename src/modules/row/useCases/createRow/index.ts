import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { RowRepo } from '../../rowRepo'
import { CreateRow } from './createRow'
import { CreateRowController } from './createRowController'

const rowRepo = new RowRepo(entitiesObject)
const createRow = new CreateRow(rowRepo)
const createRowController = new CreateRowController(createRow)

export { createRow, createRowController }