import Store from "./Store";

interface StoreExtra extends Store{
    distanceInKm:number;
    isOpen:boolean;
}

export default StoreExtra;