import React from 'react'

export default function Container({  ClassName ,children }) {
    return (    
    <div className={'container mx-auto px-4 ' + ClassName}>
        {children}
    </div>
    )
}

