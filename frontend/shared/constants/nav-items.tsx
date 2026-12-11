import { Flame, Home,  InfoIcon, Pen } from "lucide-react";

export const NAV_ITEMS = [
    {
        icon: <Home />,
        href: "/",
        label: "Лента историй"
    },
    {
        icon: <Pen />,
        href: "/add",
        label: "Оставить историю"
    },
    {
        icon: <Flame />,
        href: "/popular",
        label: "Популярное"
    },

    {
        icon: <InfoIcon />,
        href: "/about",
        label: "О проекте"
    },
]

