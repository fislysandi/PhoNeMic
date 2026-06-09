goog.provide('phonemic.platform_bridge');
phonemic.platform_bridge.bridge_object = (function phonemic$platform_bridge$bridge_object(){
return (window["phonemicBridge"]);
});
phonemic.platform_bridge.call_method = (function phonemic$platform_bridge$call_method(obj,method,payload){
var f = (obj[method]);
if(cljs.core.fn_QMARK_(f)){
if((payload == null)){
return f.call(obj);
} else {
return f.call(obj,payload);
}
} else {
return null;
}
});
phonemic.platform_bridge.normalize_js_result = (function phonemic$platform_bridge$normalize_js_result(value,default_message){
var result = (((value == null))?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),true], null):((cljs.core.boolean_QMARK_(value))?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ok","ok",967785236),value], null):cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(value,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0))
));
return phonemic.bridge.normalize_result(result,default_message);
});
phonemic.platform_bridge.invoke = (function phonemic$platform_bridge$invoke(method,payload,default_message){
var obj = phonemic.platform_bridge.bridge_object();
if(cljs.core.truth_(obj)){
try{var raw = phonemic.platform_bridge.call_method(obj,method,payload);
if(cljs.core.truth_(raw)){
return phonemic.platform_bridge.normalize_js_result(raw,default_message);
} else {
return phonemic.bridge.error_result(new cljs.core.Keyword(null,"bridge","bridge",1678116882),"Platform bridge method unavailable",["Missing method: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(method)].join(''));
}
}catch (e6203){var _ = e6203;
return phonemic.bridge.error_result(new cljs.core.Keyword(null,"bridge","bridge",1678116882),default_message,"Check platform bridge logs");
}} else {
return phonemic.bridge.error_result(new cljs.core.Keyword(null,"bridge","bridge",1678116882),"Platform bridge unavailable","Run in Android/Linux shell for device operations");
}
});
phonemic.platform_bridge.connect_BANG_ = (function phonemic$platform_bridge$connect_BANG_(transport,peer){
var payload = ({"transport": cljs.core.name(transport), "peer": (function (){var or__5002__auto__ = peer;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})()});
var generic = phonemic.platform_bridge.invoke("connect",payload,"Transport connect failed");
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(generic))){
return generic;
} else {
var G__6204 = transport;
var G__6204__$1 = (((G__6204 instanceof cljs.core.Keyword))?G__6204.fqn:null);
switch (G__6204__$1) {
case "usb":
return phonemic.platform_bridge.invoke("connectUsb",null,"USB connect failed");

break;
case "adb":
return phonemic.platform_bridge.invoke("connectAdb",(function (){var or__5002__auto__ = peer;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),"ADB connect failed");

break;
case "wifi":
return phonemic.platform_bridge.invoke("connectWifi",(function (){var or__5002__auto__ = peer;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),"Wi-Fi connect failed");

break;
case "bluetooth":
return phonemic.platform_bridge.invoke("connectBluetooth",(function (){var or__5002__auto__ = peer;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),"Bluetooth connect failed");

break;
default:
return generic;

}
}
});
phonemic.platform_bridge.disconnect_BANG_ = (function phonemic$platform_bridge$disconnect_BANG_(){
return phonemic.platform_bridge.invoke("disconnect",null,"Disconnect failed");
});
phonemic.platform_bridge.start_stream_BANG_ = (function phonemic$platform_bridge$start_stream_BANG_(){
return phonemic.platform_bridge.invoke("startStream",null,"Start stream failed");
});
phonemic.platform_bridge.stop_stream_BANG_ = (function phonemic$platform_bridge$stop_stream_BANG_(){
return phonemic.platform_bridge.invoke("stopStream",null,"Stop stream failed");
});
phonemic.platform_bridge.daemon_status_BANG_ = (function phonemic$platform_bridge$daemon_status_BANG_(){
return phonemic.platform_bridge.invoke("daemonStatus",null,"Daemon status check failed");
});
phonemic.platform_bridge.daemon_enable_BANG_ = (function phonemic$platform_bridge$daemon_enable_BANG_(){
return phonemic.platform_bridge.invoke("daemonEnable",null,"Daemon enable failed");
});
phonemic.platform_bridge.daemon_disable_BANG_ = (function phonemic$platform_bridge$daemon_disable_BANG_(){
return phonemic.platform_bridge.invoke("daemonDisable",null,"Daemon disable failed");
});
phonemic.platform_bridge.daemon_start_BANG_ = (function phonemic$platform_bridge$daemon_start_BANG_(){
return phonemic.platform_bridge.invoke("daemonStart",null,"Daemon start failed");
});
phonemic.platform_bridge.daemon_stop_BANG_ = (function phonemic$platform_bridge$daemon_stop_BANG_(){
return phonemic.platform_bridge.invoke("daemonStop",null,"Daemon stop failed");
});
phonemic.platform_bridge.daemon_install_BANG_ = (function phonemic$platform_bridge$daemon_install_BANG_(){
return phonemic.platform_bridge.invoke("daemonInstall",null,"Daemon install failed");
});
phonemic.platform_bridge.audio_precaution_BANG_ = (function phonemic$platform_bridge$audio_precaution_BANG_(speaker_mode,allow_loop_risk){
return phonemic.platform_bridge.invoke("audioPrecaution",({"speaker-mode": cljs.core.name(speaker_mode), "allow-loop-risk": cljs.core.boolean$(allow_loop_risk)}),"Audio precaution update failed");
});

//# sourceMappingURL=phonemic.platform_bridge.js.map
