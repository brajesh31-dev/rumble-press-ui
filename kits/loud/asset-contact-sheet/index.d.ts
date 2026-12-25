export interface Asset{id:string;title:string;kind:'poster'|'type'|'layout';color:string}
export interface AssetValue{query:string;kind:'all'|'poster'|'type'|'layout';order:'original'|'title';selected:string}
export interface AssetResult extends AssetValue{matches:Asset[];current:Asset}
export interface AssetContact extends HTMLElement{value:AssetValue;readonly result:AssetResult}
export interface AssetChange extends AssetResult{source:'query'|'kind'|'order'|'select'}
declare global{interface HTMLElementTagNameMap{'rumble-asset-contact':AssetContact}}
