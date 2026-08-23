class SimpleRouter {
  constructor() {
    this.routes = {};
  }
  get(path, handler) {
    this.routes['GET:' + path] = handler;
  }
}
console.log("Simple router middleware class loaded.");
