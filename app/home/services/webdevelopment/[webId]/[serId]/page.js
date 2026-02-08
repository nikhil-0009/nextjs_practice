

export default async function serId({params}) {
    const {webId, serId}=await params
    console.log(await params);
    return(<>
    <h2> you clicked on  sevice no {serId} inside webdevelopment id {webId}</h2>
    </>
    )
    
}