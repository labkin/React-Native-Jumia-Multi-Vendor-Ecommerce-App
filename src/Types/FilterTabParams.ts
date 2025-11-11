
export interface filterTab {
    _id:string;
    title:string
}

export interface filterTabParams{
    filterLabel:string;
    tabList: filterTab[]
}