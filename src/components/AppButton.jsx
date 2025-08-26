import React from "react";
import {Link} from 'react-router'

const AppButton = ({title , className , to , ...otherProps}) => {
    return (
        <Link to={to}>
            <button {...otherProps} className={"bg-blue-700 rounded cursor-pointer text-gray-100 text-sm px-7 py-3 hover:bg-blue-500 btn-pressable "+ className}>
                {title}
            </button>
        </Link>

    )
}

export default AppButton