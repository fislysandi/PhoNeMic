goog.provide('phonemic.transport');
phonemic.transport.bluetooth_mac_pattern = /^([0-9A-F]{2}:){5}[0-9A-F]{2}$/i;
phonemic.transport.normalize_peer = (function phonemic$transport$normalize_peer(peer){
var G__6199 = peer;
if((G__6199 == null)){
return null;
} else {
return clojure.string.trim(G__6199);
}
});
phonemic.transport.error_result = (function phonemic$transport$error_result(type,message,hint){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),false,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),type,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"hint","hint",439639918),hint], null)], null);
});
phonemic.transport.success_result = (function phonemic$transport$success_result(session,peer){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok","ok",967785236),true,new cljs.core.Keyword(null,"session","session",1008279103),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(session,new cljs.core.Keyword(null,"connected?","connected?",-1197551387),true),new cljs.core.Keyword(null,"peer","peer",1319662792),peer),new cljs.core.Keyword(null,"error","error",-978969032),null)], null);
});
phonemic.transport.connect_usb = (function phonemic$transport$connect_usb(session,_peer){
return phonemic.transport.success_result(session,"usb:direct");
});
phonemic.transport.connect_adb = (function phonemic$transport$connect_adb(session,peer){
var value = phonemic.transport.normalize_peer(peer);
if(clojure.string.blank_QMARK_(value)){
return phonemic.transport.error_result(new cljs.core.Keyword(null,"validation","validation",-2141396518),"ADB target is required","Use a serial (device-id) or host:port endpoint");
} else {
return phonemic.transport.success_result(session,value);
}
});
phonemic.transport.connect_wifi = (function phonemic$transport$connect_wifi(session,peer){
var value = phonemic.transport.normalize_peer(peer);
if(clojure.string.blank_QMARK_(value)){
return phonemic.transport.error_result(new cljs.core.Keyword(null,"validation","validation",-2141396518),"Wi-Fi endpoint is required","Enter phone IP or hostname");
} else {
return phonemic.transport.success_result(session,value);
}
});
phonemic.transport.connect_bluetooth = (function phonemic$transport$connect_bluetooth(session,peer){
var value = phonemic.transport.normalize_peer(peer);
if(clojure.string.blank_QMARK_(value)){
return phonemic.transport.error_result(new cljs.core.Keyword(null,"validation","validation",-2141396518),"Bluetooth device ID is required","Enter paired device name or MAC address");
} else {
if(cljs.core.truth_(cljs.core.re_matches(phonemic.transport.bluetooth_mac_pattern,value))){
return phonemic.transport.success_result(session,value);
} else {
return phonemic.transport.success_result(session,value);

}
}
});
phonemic.transport.connect_by_transport = (function phonemic$transport$connect_by_transport(session,transport,peer){
var G__6204 = transport;
var G__6204__$1 = (((G__6204 instanceof cljs.core.Keyword))?G__6204.fqn:null);
switch (G__6204__$1) {
case "usb":
return phonemic.transport.connect_usb(session,peer);

break;
case "adb":
return phonemic.transport.connect_adb(session,peer);

break;
case "wifi":
return phonemic.transport.connect_wifi(session,peer);

break;
case "bluetooth":
return phonemic.transport.connect_bluetooth(session,peer);

break;
default:
return phonemic.transport.error_result(new cljs.core.Keyword(null,"validation","validation",-2141396518),"Unsupported transport","Choose USB, ADB, Wi-Fi, or Bluetooth");

}
});
phonemic.transport.peer_placeholder = (function phonemic$transport$peer_placeholder(transport){
var G__6205 = transport;
var G__6205__$1 = (((G__6205 instanceof cljs.core.Keyword))?G__6205.fqn:null);
switch (G__6205__$1) {
case "usb":
return "No endpoint required";

break;
case "adb":
return "device-id or host:port";

break;
case "wifi":
return "IP or host";

break;
case "bluetooth":
return "device name or AA:BB:CC:DD:EE:FF";

break;
default:
return "endpoint";

}
});
phonemic.transport.known_peers = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"usb","usb",-1435901583),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["usb:direct"], null),new cljs.core.Keyword(null,"adb","adb",-1052825961),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["emulator-5554","192.168.1.42:5555"], null),new cljs.core.Keyword(null,"wifi","wifi",-1882242824),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["192.168.1.42","phonemic.local"], null),new cljs.core.Keyword(null,"bluetooth","bluetooth",1738618990),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["PhoneMic-BT","AA:BB:CC:DD:EE:FF"], null)], null);
phonemic.transport.available_peers = (function phonemic$transport$available_peers(transport){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(phonemic.transport.known_peers,transport,cljs.core.PersistentVector.EMPTY);
});

//# sourceMappingURL=phonemic.transport.js.map
