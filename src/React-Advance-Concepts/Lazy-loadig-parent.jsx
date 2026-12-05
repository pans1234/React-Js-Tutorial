import { lazy, Suspense, useState } from "react"
const LazyLoading = lazy(() => import('./Lazy-Loading'))
export default function ParentFunctionLazyLoad() {
    const [load, setLoad] = useState(false)
    return (
        // sUSPENSE WIL GIVE YPU HINT WHTEHR LOADED SUCCES FULLY OR NOT TO TAKE ANY ACTIONS ON IT !!
        // lAZY LOADING --> ONLY LOADS WHENIT EQUIRES YOU CA CHECK IT THROUGH TEH : NETWORK TAB
        <>
            <h1>ParentFunctionLazyLoad</h1>
            {
                load ? <Suspense fallback={<h3>loading...</h3>}> <LazyLoading /> </Suspense> : null
            }
            <button onClick={(event) => setLoad(true)}>Load LazyLoader</button>
        </>
    )
}