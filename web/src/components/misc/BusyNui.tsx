import React, { useState } from "react";
import useUpdateData from "../../hooks/useUpdateData";

interface setBusyNuia {
    isBusy: boolean;
}

const BusyNui: React.FC = React.memo(() => {

    const [busyNui, setBusyNuia] = useState<setBusyNuia>({
        isBusy: false
    });

    useUpdateData({
        busyNui: setBusyNuia,
    });

    return (
        <>
            <div className={`w-full h-full absolute z-[999999] ${busyNui.isBusy ? '' : 'hidden'}`}></div>
        </>
    );
});

export default BusyNui;