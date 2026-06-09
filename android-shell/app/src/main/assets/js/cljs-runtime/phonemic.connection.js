goog.provide('phonemic.connection');
phonemic.connection.valid_transport_QMARK_ = (function phonemic$connection$valid_transport_QMARK_(transport){
return cljs.core.contains_QMARK_(cljs.core.set(phonemic.config.supported_transports),transport);
});
phonemic.connection.initial_session = (function phonemic$connection$initial_session(){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"selected-transport","selected-transport",1888713771),new cljs.core.Keyword(null,"wifi","wifi",-1882242824),new cljs.core.Keyword(null,"connected?","connected?",-1197551387),false,new cljs.core.Keyword(null,"streaming?","streaming?",-88445658),false,new cljs.core.Keyword(null,"peer","peer",1319662792),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null);
});
phonemic.connection.select_transport = (function phonemic$connection$select_transport(session,transport){
if(phonemic.connection.valid_transport_QMARK_(transport)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(session,new cljs.core.Keyword(null,"selected-transport","selected-transport",1888713771),transport,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null], 0));
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(session,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"validation","validation",-2141396518),new cljs.core.Keyword(null,"message","message",-406056002),"Unsupported transport"], null));
}
});
phonemic.connection.connect = (function phonemic$connection$connect(session,peer){
var transport_id = new cljs.core.Keyword(null,"selected-transport","selected-transport",1888713771).cljs$core$IFn$_invoke$arity$1(session);
var result = phonemic.transport.connect_by_transport(session,transport_id,peer);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result))){
return new cljs.core.Keyword(null,"session","session",1008279103).cljs$core$IFn$_invoke$arity$1(result);
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(session,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(result));
}
});
phonemic.connection.disconnect = (function phonemic$connection$disconnect(session){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(session,new cljs.core.Keyword(null,"connected?","connected?",-1197551387),false),new cljs.core.Keyword(null,"streaming?","streaming?",-88445658),false);
});
phonemic.connection.start_stream = (function phonemic$connection$start_stream(session){
if(cljs.core.truth_(new cljs.core.Keyword(null,"connected?","connected?",-1197551387).cljs$core$IFn$_invoke$arity$1(session))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(session,new cljs.core.Keyword(null,"streaming?","streaming?",-88445658),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null], 0));
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(session,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"message","message",-406056002),"Connect first"], null));
}
});
phonemic.connection.stop_stream = (function phonemic$connection$stop_stream(session){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(session,new cljs.core.Keyword(null,"streaming?","streaming?",-88445658),false);
});

//# sourceMappingURL=phonemic.connection.js.map
