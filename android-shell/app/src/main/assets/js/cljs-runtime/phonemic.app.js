goog.provide('phonemic.app');
if((typeof phonemic !== 'undefined') && (typeof phonemic.app !== 'undefined') && (typeof phonemic.app.app_state !== 'undefined')){
} else {
phonemic.app.app_state = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(phonemic.connection.initial_session(),new cljs.core.Keyword(null,"peer-input","peer-input",632565931),"",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"daemon","daemon",-1772210714),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"enabled","enabled",1195909756),false,new cljs.core.Keyword(null,"active","active",1895962068),false,new cljs.core.Keyword(null,"known","known",1655795903),false], null),new cljs.core.Keyword(null,"precaution","precaution",-1021344643),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"speaker-mode","speaker-mode",-785786155),new cljs.core.Keyword(null,"unknown","unknown",-935977881),new cljs.core.Keyword(null,"allow-loop-risk","allow-loop-risk",-2009708435),false], null),new cljs.core.Keyword(null,"show-onboarding","show-onboarding",-191073210),true], 0)));
}
phonemic.app.apply_bridge_result = (function phonemic$app$apply_bridge_result(result,success_fn){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result))){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(phonemic.app.app_state,success_fn);
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(result));
}
});
phonemic.app.refresh_daemon_status_BANG_ = (function phonemic$app$refresh_daemon_status_BANG_(){
var result = phonemic.platform_bridge.daemon_status_BANG_();
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result))){
var map__6203 = new cljs.core.Keyword(null,"daemon","daemon",-1772210714).cljs$core$IFn$_invoke$arity$1(result);
var map__6203__$1 = cljs.core.__destructure_map(map__6203);
var active = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6203__$1,new cljs.core.Keyword(null,"active","active",1895962068));
var enabled = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6203__$1,new cljs.core.Keyword(null,"enabled","enabled",1195909756));
var precaution = new cljs.core.Keyword(null,"precaution","precaution",-1021344643).cljs$core$IFn$_invoke$arity$1(result);
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"daemon","daemon",-1772210714),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"active","active",1895962068),active === true,new cljs.core.Keyword(null,"enabled","enabled",1195909756),enabled === true,new cljs.core.Keyword(null,"known","known",1655795903),true], null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"precaution","precaution",-1021344643),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"speaker-mode","speaker-mode",-785786155),(function (){var or__5002__auto__ = (function (){var G__6204 = precaution;
var G__6204__$1 = (((G__6204 == null))?null:new cljs.core.Keyword(null,"speaker-mode","speaker-mode",-785786155).cljs$core$IFn$_invoke$arity$1(G__6204));
if((G__6204__$1 == null)){
return null;
} else {
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(G__6204__$1);
}
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"unknown","unknown",-935977881);
}
})(),new cljs.core.Keyword(null,"allow-loop-risk","allow-loop-risk",-2009708435),cljs.core.boolean$(new cljs.core.Keyword(null,"allow-loop-risk","allow-loop-risk",-2009708435).cljs$core$IFn$_invoke$arity$1(precaution))], null),new cljs.core.Keyword(null,"error","error",-978969032),null], 0));
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"daemon","daemon",-1772210714),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"active","active",1895962068),false,new cljs.core.Keyword(null,"enabled","enabled",1195909756),false,new cljs.core.Keyword(null,"known","known",1655795903),false], null));
}
});
phonemic.app.daemon_action_BANG_ = (function phonemic$app$daemon_action_BANG_(action_fn){
var result = (action_fn.cljs$core$IFn$_invoke$arity$0 ? action_fn.cljs$core$IFn$_invoke$arity$0() : action_fn.call(null, ));
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result))){
return phonemic.app.refresh_daemon_status_BANG_();
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(result));
}
});
phonemic.app.first_run_QMARK_ = (function phonemic$app$first_run_QMARK_(){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("true",localStorage.getItem("phonemic.onboarding.dismissed"));
});
phonemic.app.dismiss_onboarding_BANG_ = (function phonemic$app$dismiss_onboarding_BANG_(){
localStorage.setItem("phonemic.onboarding.dismissed","true");

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"show-onboarding","show-onboarding",-191073210),false);
});
phonemic.app.quick_daemon_setup_BANG_ = (function phonemic$app$quick_daemon_setup_BANG_(){
var seq__6205_6223 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.platform_bridge.daemon_install_BANG_,phonemic.platform_bridge.daemon_enable_BANG_,phonemic.platform_bridge.daemon_start_BANG_], null));
var chunk__6206_6224 = null;
var count__6207_6225 = (0);
var i__6208_6226 = (0);
while(true){
if((i__6208_6226 < count__6207_6225)){
var action_6227 = chunk__6206_6224.cljs$core$IIndexed$_nth$arity$2(null, i__6208_6226);
var result_6228 = (action_6227.cljs$core$IFn$_invoke$arity$0 ? action_6227.cljs$core$IFn$_invoke$arity$0() : action_6227.call(null, ));
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result_6228))){
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(result_6228));
}


var G__6229 = seq__6205_6223;
var G__6230 = chunk__6206_6224;
var G__6231 = count__6207_6225;
var G__6232 = (i__6208_6226 + (1));
seq__6205_6223 = G__6229;
chunk__6206_6224 = G__6230;
count__6207_6225 = G__6231;
i__6208_6226 = G__6232;
continue;
} else {
var temp__5804__auto___6233 = cljs.core.seq(seq__6205_6223);
if(temp__5804__auto___6233){
var seq__6205_6234__$1 = temp__5804__auto___6233;
if(cljs.core.chunked_seq_QMARK_(seq__6205_6234__$1)){
var c__5525__auto___6235 = cljs.core.chunk_first(seq__6205_6234__$1);
var G__6236 = cljs.core.chunk_rest(seq__6205_6234__$1);
var G__6237 = c__5525__auto___6235;
var G__6238 = cljs.core.count(c__5525__auto___6235);
var G__6239 = (0);
seq__6205_6223 = G__6236;
chunk__6206_6224 = G__6237;
count__6207_6225 = G__6238;
i__6208_6226 = G__6239;
continue;
} else {
var action_6240 = cljs.core.first(seq__6205_6234__$1);
var result_6241 = (action_6240.cljs$core$IFn$_invoke$arity$0 ? action_6240.cljs$core$IFn$_invoke$arity$0() : action_6240.call(null, ));
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result_6241))){
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(result_6241));
}


var G__6242 = cljs.core.next(seq__6205_6234__$1);
var G__6243 = null;
var G__6244 = (0);
var G__6245 = (0);
seq__6205_6223 = G__6242;
chunk__6206_6224 = G__6243;
count__6207_6225 = G__6244;
i__6208_6226 = G__6245;
continue;
}
} else {
}
}
break;
}

return phonemic.app.refresh_daemon_status_BANG_();
});
phonemic.app.set_speaker_mode_BANG_ = (function phonemic$app$set_speaker_mode_BANG_(speaker_mode){
var allow_loop_risk = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(phonemic.app.app_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"precaution","precaution",-1021344643),new cljs.core.Keyword(null,"allow-loop-risk","allow-loop-risk",-2009708435)], null));
var result = phonemic.platform_bridge.audio_precaution_BANG_(speaker_mode,allow_loop_risk);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result))){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"precaution","precaution",-1021344643),new cljs.core.Keyword(null,"speaker-mode","speaker-mode",-785786155)], null),speaker_mode);
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(result));
}
});
phonemic.app.set_loop_risk_BANG_ = (function phonemic$app$set_loop_risk_BANG_(allow_loop_risk){
var speaker_mode = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(phonemic.app.app_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"precaution","precaution",-1021344643),new cljs.core.Keyword(null,"speaker-mode","speaker-mode",-785786155)], null));
var result = phonemic.platform_bridge.audio_precaution_BANG_(speaker_mode,allow_loop_risk);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok","ok",967785236).cljs$core$IFn$_invoke$arity$1(result))){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"precaution","precaution",-1021344643),new cljs.core.Keyword(null,"allow-loop-risk","allow-loop-risk",-2009708435)], null),allow_loop_risk);
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(result));
}
});
phonemic.app.select_transport_BANG_ = (function phonemic$app$select_transport_BANG_(transport_id){
var default_peer = cljs.core.first(phonemic.transport.available_peers(transport_id));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(phonemic.app.app_state,(function (state){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(phonemic.connection.select_transport(state,transport_id),new cljs.core.Keyword(null,"peer-input","peer-input",632565931),(function (){var or__5002__auto__ = default_peer;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
}));
});
phonemic.app.transport_button = (function phonemic$app$transport_button(transport){
var selected = new cljs.core.Keyword(null,"selected-transport","selected-transport",1888713771).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(phonemic.app.app_state));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(selected,transport))?"active":null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.select_transport_BANG_(transport);
})], null),phonemic.config.transport_label(transport)], null);
});
phonemic.app.peer_button = (function phonemic$app$peer_button(peer){
var selected_peer = new cljs.core.Keyword(null,"peer-input","peer-input",632565931).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(phonemic.app.app_state));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(selected_peer,peer))?"active":null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"peer-input","peer-input",632565931),peer,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null], 0));
})], null),peer], null);
});
phonemic.app.status_badge = (function phonemic$app$status_badge(){
var map__6209 = cljs.core.deref(phonemic.app.app_state);
var map__6209__$1 = cljs.core.__destructure_map(map__6209);
var connected_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6209__$1,new cljs.core.Keyword(null,"connected?","connected?",-1197551387));
var streaming_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6209__$1,new cljs.core.Keyword(null,"streaming?","streaming?",-88445658));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),(cljs.core.truth_(streaming_QMARK_)?"Status: streaming":(cljs.core.truth_(connected_QMARK_)?"Status: connected":"Status: idle"
))], null);
});
phonemic.app.daemon_status_badge = (function phonemic$app$daemon_status_badge(){
var map__6210 = new cljs.core.Keyword(null,"daemon","daemon",-1772210714).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(phonemic.app.app_state));
var map__6210__$1 = cljs.core.__destructure_map(map__6210);
var known = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6210__$1,new cljs.core.Keyword(null,"known","known",1655795903));
var active = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6210__$1,new cljs.core.Keyword(null,"active","active",1895962068));
var enabled = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6210__$1,new cljs.core.Keyword(null,"enabled","enabled",1195909756));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),(cljs.core.truth_(known)?["Daemon: ",(cljs.core.truth_(active)?"running":"stopped")," / ",(cljs.core.truth_(enabled)?"enabled":"disabled")].join(''):"Daemon: unavailable")], null);
});
phonemic.app.precaution_controls = (function phonemic$app$precaution_controls(){
var map__6211 = new cljs.core.Keyword(null,"precaution","precaution",-1021344643).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(phonemic.app.app_state));
var map__6211__$1 = cljs.core.__destructure_map(map__6211);
var speaker_mode = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6211__$1,new cljs.core.Keyword(null,"speaker-mode","speaker-mode",-785786155));
var allow_loop_risk = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6211__$1,new cljs.core.Keyword(null,"allow-loop-risk","allow-loop-risk",-2009708435));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.section","div.section",-982365435),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),"Audio precaution"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p.muted","p.muted",280260596),"Prevent speaker feedback loops by default."], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.row","div.row",133678515),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(speaker_mode,new cljs.core.Keyword(null,"headphones","headphones",224876947)))?"active":null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.set_speaker_mode_BANG_(new cljs.core.Keyword(null,"headphones","headphones",224876947));
})], null),"Using headphones"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(speaker_mode,new cljs.core.Keyword(null,"speakers","speakers",-1482635163)))?"active":null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.set_speaker_mode_BANG_(new cljs.core.Keyword(null,"speakers","speakers",-1482635163));
})], null),"Using speakers"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(speaker_mode,new cljs.core.Keyword(null,"unknown","unknown",-935977881)))?"active":null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.set_speaker_mode_BANG_(new cljs.core.Keyword(null,"unknown","unknown",-935977881));
})], null),"Unknown"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.row","div.row",133678515),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(cljs.core.truth_(allow_loop_risk)?"active":null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.set_loop_risk_BANG_(cljs.core.not(allow_loop_risk));
})], null),(cljs.core.truth_(allow_loop_risk)?"Allow speaker streaming: ON":"Allow speaker streaming: OFF")], null)], null)], null);
});
phonemic.app.error_view = (function phonemic$app$error_view(){
var map__6212 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(phonemic.app.app_state));
var map__6212__$1 = cljs.core.__destructure_map(map__6212);
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6212__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var hint = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6212__$1,new cljs.core.Keyword(null,"hint","hint",439639918));
if(cljs.core.truth_(message)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"color","color",1011675173),"#fca5a5"], null)], null),message], null),(cljs.core.truth_(hint)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p.muted","p.muted",280260596),hint], null):null)], null);
} else {
return null;
}
});
phonemic.app.controls = (function phonemic$app$controls(){
var map__6214 = cljs.core.deref(phonemic.app.app_state);
var map__6214__$1 = cljs.core.__destructure_map(map__6214);
var connected_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6214__$1,new cljs.core.Keyword(null,"connected?","connected?",-1197551387));
var streaming_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6214__$1,new cljs.core.Keyword(null,"streaming?","streaming?",-88445658));
var peer_input = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6214__$1,new cljs.core.Keyword(null,"peer-input","peer-input",632565931));
var selected_transport = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6214__$1,new cljs.core.Keyword(null,"selected-transport","selected-transport",1888713771));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.layout","div.layout",-118565911),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.center-action","div.center-action",571988206),(cljs.core.truth_(connected_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.primary.connect-button","button.primary.connect-button",-460908324),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.apply_bridge_result(phonemic.platform_bridge.disconnect_BANG_(),phonemic.connection.disconnect);
})], null),"Disconnect"], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.primary.connect-button","button.primary.connect-button",-460908324),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.apply_bridge_result(phonemic.platform_bridge.connect_BANG_(selected_transport,peer_input),(function (state){
return phonemic.connection.connect(state,peer_input);
}));
})], null),"Connect"], null))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.section","div.section",-982365435),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),"Method of connection"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.row","div.row",133678515),(function (){var iter__5480__auto__ = (function phonemic$app$controls_$_iter__6215(s__6216){
return (new cljs.core.LazySeq(null,(function (){
var s__6216__$1 = s__6216;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__6216__$1);
if(temp__5804__auto__){
var s__6216__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__6216__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__6216__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__6218 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__6217 = (0);
while(true){
if((i__6217 < size__5479__auto__)){
var transport_id = cljs.core._nth(c__5478__auto__,i__6217);
cljs.core.chunk_append(b__6218,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.transport_button,transport_id], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),transport_id], null)));

var G__6246 = (i__6217 + (1));
i__6217 = G__6246;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__6218),phonemic$app$controls_$_iter__6215(cljs.core.chunk_rest(s__6216__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__6218),null);
}
} else {
var transport_id = cljs.core.first(s__6216__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.transport_button,transport_id], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),transport_id], null)),phonemic$app$controls_$_iter__6215(cljs.core.rest(s__6216__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(phonemic.config.supported_transports);
})()], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.section","div.section",-982365435),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),"Available peers"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.row","div.row",133678515),(function (){var iter__5480__auto__ = (function phonemic$app$controls_$_iter__6219(s__6220){
return (new cljs.core.LazySeq(null,(function (){
var s__6220__$1 = s__6220;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__6220__$1);
if(temp__5804__auto__){
var s__6220__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__6220__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__6220__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__6222 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__6221 = (0);
while(true){
if((i__6221 < size__5479__auto__)){
var peer = cljs.core._nth(c__5478__auto__,i__6221);
cljs.core.chunk_append(b__6222,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.peer_button,peer], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),peer], null)));

var G__6247 = (i__6221 + (1));
i__6221 = G__6247;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__6222),phonemic$app$controls_$_iter__6219(cljs.core.chunk_rest(s__6220__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__6222),null);
}
} else {
var peer = cljs.core.first(s__6220__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.peer_button,peer], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),peer], null)),phonemic$app$controls_$_iter__6219(cljs.core.rest(s__6220__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(phonemic.transport.available_peers(selected_transport));
})()], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"peer",new cljs.core.Keyword(null,"value","value",305978217),peer_input,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),phonemic.transport.peer_placeholder(selected_transport),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__6213_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"peer-input","peer-input",632565931),p1__6213_SHARP_.target.value);
})], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.row","div.row",133678515),(cljs.core.truth_(streaming_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.apply_bridge_result(phonemic.platform_bridge.stop_stream_BANG_(),phonemic.connection.stop_stream);
})], null),"Stop stream"], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.apply_bridge_result(phonemic.platform_bridge.start_stream_BANG_(),phonemic.connection.start_stream);
})], null),"Start stream"], null))], null)], null);
});
phonemic.app.daemon_controls = (function phonemic$app$daemon_controls(){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.section","div.section",-982365435),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),"Daemon"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.daemon_status_badge], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.row","div.row",133678515),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.daemon_action_BANG_(phonemic.platform_bridge.daemon_install_BANG_);
})], null),"Install service"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.daemon_action_BANG_(phonemic.platform_bridge.daemon_enable_BANG_);
})], null),"Enable daemon"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.daemon_action_BANG_(phonemic.platform_bridge.daemon_disable_BANG_);
})], null),"Disable daemon"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.daemon_action_BANG_(phonemic.platform_bridge.daemon_start_BANG_);
})], null),"Start daemon"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return phonemic.app.daemon_action_BANG_(phonemic.platform_bridge.daemon_stop_BANG_);
})], null),"Stop daemon"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),phonemic.app.refresh_daemon_status_BANG_], null),"Refresh status"], null)], null)], null);
});
phonemic.app.onboarding_banner = (function phonemic$app$onboarding_banner(){
if(cljs.core.truth_(new cljs.core.Keyword(null,"show-onboarding","show-onboarding",-191073210).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(phonemic.app.app_state)))){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.banner","div.banner",1606340820),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),"Quick setup"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p.muted","p.muted",280260596),"1) Install service  2) Enable daemon  3) Start daemon"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.row","div.row",133678515),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.primary","button.primary",-486456892),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),phonemic.app.quick_daemon_setup_BANG_], null),"Run quick setup"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),phonemic.app.dismiss_onboarding_BANG_], null),"Got it"], null)], null)], null);
} else {
return null;
}
});
phonemic.app.app_shell = (function phonemic$app$app_shell(){
return new cljs.core.PersistentVector(null, 9, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card","div.card",-459317104),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),phonemic.config.app_name], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p.muted","p.muted",280260596),"Use your Android phone as a Linux microphone."], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.onboarding_banner], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.status_badge], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.precaution_controls], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.daemon_controls], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.controls], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [phonemic.app.error_view], null)], null);
});
phonemic.app.app_root = (function phonemic$app$app_root(){
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (){
phonemic.app.refresh_daemon_status_BANG_();

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(phonemic.app.app_state,cljs.core.assoc,new cljs.core.Keyword(null,"show-onboarding","show-onboarding",-191073210),phonemic.app.first_run_QMARK_());
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),phonemic.app.app_shell], null));
});

//# sourceMappingURL=phonemic.app.js.map
