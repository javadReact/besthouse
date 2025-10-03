import Local from "next/font/local";
import {NextFont} from "next/dist/compiled/@next/font";

export const peyda: NextFont = Local({
    src: [
        {
            path: './peyda/ttf/Peyda-Regular.ttf',
            weight: '400',
            style: 'normal',
        },
        {
            path: './peyda/ttf/Peyda-Bold.ttf',
            weight: '500',
            style: 'normal',
        },
    ],
})