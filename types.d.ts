/* eslint-disable */
/// <reference types="@scripts/types" />

type PromiseType<T extends Promise<any>> = T extends Promise<infer R> ? R : any;

/* eslint-disable */