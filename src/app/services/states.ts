import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export class States {

    state !: number

    constructor() { }
    
    getState() {
        return this.state
    }
    
    setState(state: number) {
        this.state = state
    }
    
}
