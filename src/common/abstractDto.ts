import { validate } from 'class-validator'
import { parseError } from '../utils/parseClassValidatorError'

export interface IAbsractDto {
    isValid(instance: object): Promise<any>;
}


export abstract class AbstractDto implements IAbsractDto {

    // Vérifie si l'instance des autres classes DTO sont valides
    public async isValid(instance: object): Promise<any> {
        return parseError(await validate(instance))
    }
}



// Class abstract n'est jamais instanciée 
// On la passe aux autres classes DTO pour qu'elles héritent de ses propriétés
