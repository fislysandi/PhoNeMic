goog.provide('phonemic.bridge');
phonemic.bridge.error_result = (function phonemic$bridge$error_result(type,message,hint){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),type,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"hint","hint",439639918),hint], null)], null);
});
phonemic.bridge.success_result = (function phonemic$bridge$success_result(var_args){
var G__6204 = arguments.length;
switch (G__6204) {
case 0:
return phonemic.bridge.success_result.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return phonemic.bridge.success_result.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(phonemic.bridge.success_result.cljs$core$IFn$_invoke$arity$0 = (function (){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),true], null);
}));

(phonemic.bridge.success_result.cljs$core$IFn$_invoke$arity$1 = (function (payload){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),true], null),payload], 0));
}));

(phonemic.bridge.success_result.cljs$lang$maxFixedArity = 1);

phonemic.bridge.normalize_result = (function phonemic$bridge$normalize_result(result,default_message){
var value = (function (){var or__5002__auto__ = result;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})();
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(true,new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(value))){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),true], null),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(value,new cljs.core.Keyword(null,"ok","ok",967785236))], 0));
} else {
var map__6205 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(value);
var map__6205__$1 = cljs.core.__destructure_map(map__6205);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6205__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6205__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var hint = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6205__$1,new cljs.core.Keyword(null,"hint","hint",439639918));
return phonemic.bridge.error_result((function (){var or__5002__auto__ = type;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"bridge","bridge",1678116882);
}
})(),(function (){var or__5002__auto__ = message;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return default_message;
}
})(),hint);
}
});

//# sourceMappingURL=phonemic.bridge.js.map
