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

export const login = (secret: string) => {
    return new Promise(async resolve => {
        let req = await fetch(BASE_URL + "/admin/login", {
            method: 'POST',
            headers: {
                "Content-type": "application/json",
                authorization: secret
            }
        })

        if (req.status === 200) {
            localStorage.setItem("secret", secret)
            resolve(true)
        }
        else resolve(false)
    })
}
