#!/usr/bin/env node

import { hello } from "./index";

const name = process.argv[2] ?? "world";
console.log(hello(name));
