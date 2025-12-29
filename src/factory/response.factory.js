import responseEnum from '../enums/responseType.js';

export default async function reponseFactory(reponseType, data = {}) {
    const response = responseEnum[reponseType];

    return Object.freeze({
        ...response,
        ...data,
        timestamp: Date.now()
    });
}