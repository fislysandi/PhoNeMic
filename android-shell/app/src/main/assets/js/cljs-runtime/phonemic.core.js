goog.provide('phonemic.core');
phonemic.core.mount_root = (function phonemic$core$mount_root(){
var temp__5804__auto__ = document.getElementById("app");
if(cljs.core.truth_(temp__5804__auto__)){
var root = temp__5804__auto__;
return reagent.dom.render.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.app_root], null),root);
} else {
return null;
}
});
phonemic.core.init = (function phonemic$core$init(){
return phonemic.core.mount_root();
});
goog.exportSymbol('phonemic.core.init', phonemic.core.init);

//# sourceMappingURL=phonemic.core.js.map
