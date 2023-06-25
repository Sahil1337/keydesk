const BASE_URL = "/api"
//@ts-ignore
export const getKeyInfo = (key: string): Promise<any> => {
    return new Promise(async resolve => {

        await fetch(BASE_URL + "/keyinfo", {
            method: "POST",
            body: JSON.stringify({
                key
            }),
            //@ts-ignore
            headers: {
                "Content-Type": "application/json",
            }
        }).catch(err => resolve({
            error: err.message
        }))
            .then(async res => {
                //@ts-ignore
                if (res.status === 400) {
                    resolve({
                        error: "Invalid key"
                    })
                    return
                }

                resolve(await res!.json())
            })
    })
}
