goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___18419 = arguments.length;
var i__5727__auto___18420 = (0);
while(true){
if((i__5727__auto___18420 < len__5726__auto___18419)){
args__5732__auto__.push((arguments[i__5727__auto___18420]));

var G__18421 = (i__5727__auto___18420 + (1));
i__5727__auto___18420 = G__18421;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq18060){
var G__18061 = cljs.core.first(seq18060);
var seq18060__$1 = cljs.core.next(seq18060);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__18061,seq18060__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__18065 = cljs.core.seq(sources);
var chunk__18066 = null;
var count__18067 = (0);
var i__18068 = (0);
while(true){
if((i__18068 < count__18067)){
var map__18077 = chunk__18066.cljs$core$IIndexed$_nth$arity$2(null, i__18068);
var map__18077__$1 = cljs.core.__destructure_map(map__18077);
var src = map__18077__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18077__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18077__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18077__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18077__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e18078){var e_18422 = e18078;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_18422);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_18422.message)].join('')));
}

var G__18423 = seq__18065;
var G__18424 = chunk__18066;
var G__18425 = count__18067;
var G__18426 = (i__18068 + (1));
seq__18065 = G__18423;
chunk__18066 = G__18424;
count__18067 = G__18425;
i__18068 = G__18426;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18065);
if(temp__5804__auto__){
var seq__18065__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18065__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18065__$1);
var G__18427 = cljs.core.chunk_rest(seq__18065__$1);
var G__18428 = c__5525__auto__;
var G__18429 = cljs.core.count(c__5525__auto__);
var G__18430 = (0);
seq__18065 = G__18427;
chunk__18066 = G__18428;
count__18067 = G__18429;
i__18068 = G__18430;
continue;
} else {
var map__18085 = cljs.core.first(seq__18065__$1);
var map__18085__$1 = cljs.core.__destructure_map(map__18085);
var src = map__18085__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18085__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18085__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18085__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18085__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e18086){var e_18431 = e18086;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_18431);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_18431.message)].join('')));
}

var G__18432 = cljs.core.next(seq__18065__$1);
var G__18433 = null;
var G__18434 = (0);
var G__18435 = (0);
seq__18065 = G__18432;
chunk__18066 = G__18433;
count__18067 = G__18434;
i__18068 = G__18435;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (){
return shadow.cljs.devtools.client.browser.do_js_load(sources);
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__18097 = cljs.core.seq(js_requires);
var chunk__18098 = null;
var count__18099 = (0);
var i__18100 = (0);
while(true){
if((i__18100 < count__18099)){
var js_ns = chunk__18098.cljs$core$IIndexed$_nth$arity$2(null, i__18100);
var require_str_18436 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_18436);


var G__18437 = seq__18097;
var G__18438 = chunk__18098;
var G__18439 = count__18099;
var G__18440 = (i__18100 + (1));
seq__18097 = G__18437;
chunk__18098 = G__18438;
count__18099 = G__18439;
i__18100 = G__18440;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18097);
if(temp__5804__auto__){
var seq__18097__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18097__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18097__$1);
var G__18441 = cljs.core.chunk_rest(seq__18097__$1);
var G__18442 = c__5525__auto__;
var G__18443 = cljs.core.count(c__5525__auto__);
var G__18444 = (0);
seq__18097 = G__18441;
chunk__18098 = G__18442;
count__18099 = G__18443;
i__18100 = G__18444;
continue;
} else {
var js_ns = cljs.core.first(seq__18097__$1);
var require_str_18445 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_18445);


var G__18446 = cljs.core.next(seq__18097__$1);
var G__18447 = null;
var G__18448 = (0);
var G__18449 = (0);
seq__18097 = G__18446;
chunk__18098 = G__18447;
count__18099 = G__18448;
i__18100 = G__18449;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__18116){
var map__18118 = p__18116;
var map__18118__$1 = cljs.core.__destructure_map(map__18118);
var msg = map__18118__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18118__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18118__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__18121(s__18122){
return (new cljs.core.LazySeq(null,(function (){
var s__18122__$1 = s__18122;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__18122__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var map__18130 = cljs.core.first(xs__6360__auto__);
var map__18130__$1 = cljs.core.__destructure_map(map__18130);
var src = map__18130__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18130__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18130__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5476__auto__ = ((function (s__18122__$1,map__18130,map__18130__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__18118,map__18118__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__18121_$_iter__18123(s__18124){
return (new cljs.core.LazySeq(null,((function (s__18122__$1,map__18130,map__18130__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__18118,map__18118__$1,msg,info,reload_info){
return (function (){
var s__18124__$1 = s__18124;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__18124__$1);
if(temp__5804__auto____$1){
var s__18124__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__18124__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__18124__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__18126 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__18125 = (0);
while(true){
if((i__18125 < size__5479__auto__)){
var warning = cljs.core._nth(c__5478__auto__,i__18125);
cljs.core.chunk_append(b__18126,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__18450 = (i__18125 + (1));
i__18125 = G__18450;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__18126),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__18121_$_iter__18123(cljs.core.chunk_rest(s__18124__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__18126),null);
}
} else {
var warning = cljs.core.first(s__18124__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__18121_$_iter__18123(cljs.core.rest(s__18124__$2)));
}
} else {
return null;
}
break;
}
});})(s__18122__$1,map__18130,map__18130__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__18118,map__18118__$1,msg,info,reload_info))
,null,null));
});})(s__18122__$1,map__18130,map__18130__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__18118,map__18118__$1,msg,info,reload_info))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(warnings));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__18121(cljs.core.rest(s__18122__$1)));
} else {
var G__18451 = cljs.core.rest(s__18122__$1);
s__18122__$1 = G__18451;
continue;
}
} else {
var G__18452 = cljs.core.rest(s__18122__$1);
s__18122__$1 = G__18452;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__18142_18453 = cljs.core.seq(warnings);
var chunk__18143_18454 = null;
var count__18144_18455 = (0);
var i__18145_18456 = (0);
while(true){
if((i__18145_18456 < count__18144_18455)){
var map__18153_18457 = chunk__18143_18454.cljs$core$IIndexed$_nth$arity$2(null, i__18145_18456);
var map__18153_18458__$1 = cljs.core.__destructure_map(map__18153_18457);
var w_18459 = map__18153_18458__$1;
var msg_18460__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18153_18458__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_18461 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18153_18458__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_18462 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18153_18458__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_18463 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18153_18458__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_18463)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_18461),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_18462),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_18460__$1)].join(''));


var G__18464 = seq__18142_18453;
var G__18465 = chunk__18143_18454;
var G__18466 = count__18144_18455;
var G__18467 = (i__18145_18456 + (1));
seq__18142_18453 = G__18464;
chunk__18143_18454 = G__18465;
count__18144_18455 = G__18466;
i__18145_18456 = G__18467;
continue;
} else {
var temp__5804__auto___18468 = cljs.core.seq(seq__18142_18453);
if(temp__5804__auto___18468){
var seq__18142_18469__$1 = temp__5804__auto___18468;
if(cljs.core.chunked_seq_QMARK_(seq__18142_18469__$1)){
var c__5525__auto___18470 = cljs.core.chunk_first(seq__18142_18469__$1);
var G__18471 = cljs.core.chunk_rest(seq__18142_18469__$1);
var G__18472 = c__5525__auto___18470;
var G__18473 = cljs.core.count(c__5525__auto___18470);
var G__18474 = (0);
seq__18142_18453 = G__18471;
chunk__18143_18454 = G__18472;
count__18144_18455 = G__18473;
i__18145_18456 = G__18474;
continue;
} else {
var map__18156_18475 = cljs.core.first(seq__18142_18469__$1);
var map__18156_18476__$1 = cljs.core.__destructure_map(map__18156_18475);
var w_18477 = map__18156_18476__$1;
var msg_18478__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18156_18476__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_18479 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18156_18476__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_18480 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18156_18476__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_18481 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18156_18476__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_18481)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_18479),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_18480),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_18478__$1)].join(''));


var G__18482 = cljs.core.next(seq__18142_18469__$1);
var G__18483 = null;
var G__18484 = (0);
var G__18485 = (0);
seq__18142_18453 = G__18482;
chunk__18143_18454 = G__18483;
count__18144_18455 = G__18484;
i__18145_18456 = G__18485;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__18115_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__18115_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5000__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5000__auto____$1){
return new$;
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__18157){
var map__18158 = p__18157;
var map__18158__$1 = cljs.core.__destructure_map(map__18158);
var msg = map__18158__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18158__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18158__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__18159 = cljs.core.seq(updates);
var chunk__18161 = null;
var count__18162 = (0);
var i__18163 = (0);
while(true){
if((i__18163 < count__18162)){
var path = chunk__18161.cljs$core$IIndexed$_nth$arity$2(null, i__18163);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__18293_18486 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__18297_18487 = null;
var count__18298_18488 = (0);
var i__18299_18489 = (0);
while(true){
if((i__18299_18489 < count__18298_18488)){
var node_18490 = chunk__18297_18487.cljs$core$IIndexed$_nth$arity$2(null, i__18299_18489);
if(cljs.core.not(node_18490.shadow$old)){
var path_match_18491 = shadow.cljs.devtools.client.browser.match_paths(node_18490.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18491)){
var new_link_18492 = (function (){var G__18325 = node_18490.cloneNode(true);
G__18325.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18491),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18325;
})();
(node_18490.shadow$old = true);

(new_link_18492.onload = ((function (seq__18293_18486,chunk__18297_18487,count__18298_18488,i__18299_18489,seq__18159,chunk__18161,count__18162,i__18163,new_link_18492,path_match_18491,node_18490,path,map__18158,map__18158__$1,msg,updates,reload_info){
return (function (e){
var seq__18326_18493 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18328_18494 = null;
var count__18329_18495 = (0);
var i__18330_18496 = (0);
while(true){
if((i__18330_18496 < count__18329_18495)){
var map__18334_18497 = chunk__18328_18494.cljs$core$IIndexed$_nth$arity$2(null, i__18330_18496);
var map__18334_18498__$1 = cljs.core.__destructure_map(map__18334_18497);
var task_18499 = map__18334_18498__$1;
var fn_str_18500 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18334_18498__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18501 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18334_18498__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18502 = goog.getObjectByName(fn_str_18500,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18501)].join(''));

(fn_obj_18502.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18502.cljs$core$IFn$_invoke$arity$2(path,new_link_18492) : fn_obj_18502.call(null, path,new_link_18492));


var G__18503 = seq__18326_18493;
var G__18504 = chunk__18328_18494;
var G__18505 = count__18329_18495;
var G__18506 = (i__18330_18496 + (1));
seq__18326_18493 = G__18503;
chunk__18328_18494 = G__18504;
count__18329_18495 = G__18505;
i__18330_18496 = G__18506;
continue;
} else {
var temp__5804__auto___18507 = cljs.core.seq(seq__18326_18493);
if(temp__5804__auto___18507){
var seq__18326_18508__$1 = temp__5804__auto___18507;
if(cljs.core.chunked_seq_QMARK_(seq__18326_18508__$1)){
var c__5525__auto___18509 = cljs.core.chunk_first(seq__18326_18508__$1);
var G__18510 = cljs.core.chunk_rest(seq__18326_18508__$1);
var G__18511 = c__5525__auto___18509;
var G__18512 = cljs.core.count(c__5525__auto___18509);
var G__18513 = (0);
seq__18326_18493 = G__18510;
chunk__18328_18494 = G__18511;
count__18329_18495 = G__18512;
i__18330_18496 = G__18513;
continue;
} else {
var map__18335_18514 = cljs.core.first(seq__18326_18508__$1);
var map__18335_18515__$1 = cljs.core.__destructure_map(map__18335_18514);
var task_18516 = map__18335_18515__$1;
var fn_str_18517 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18335_18515__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18518 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18335_18515__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18519 = goog.getObjectByName(fn_str_18517,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18518)].join(''));

(fn_obj_18519.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18519.cljs$core$IFn$_invoke$arity$2(path,new_link_18492) : fn_obj_18519.call(null, path,new_link_18492));


var G__18520 = cljs.core.next(seq__18326_18508__$1);
var G__18521 = null;
var G__18522 = (0);
var G__18523 = (0);
seq__18326_18493 = G__18520;
chunk__18328_18494 = G__18521;
count__18329_18495 = G__18522;
i__18330_18496 = G__18523;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18490);
});})(seq__18293_18486,chunk__18297_18487,count__18298_18488,i__18299_18489,seq__18159,chunk__18161,count__18162,i__18163,new_link_18492,path_match_18491,node_18490,path,map__18158,map__18158__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18491], 0));

goog.dom.insertSiblingAfter(new_link_18492,node_18490);


var G__18524 = seq__18293_18486;
var G__18525 = chunk__18297_18487;
var G__18526 = count__18298_18488;
var G__18527 = (i__18299_18489 + (1));
seq__18293_18486 = G__18524;
chunk__18297_18487 = G__18525;
count__18298_18488 = G__18526;
i__18299_18489 = G__18527;
continue;
} else {
var G__18528 = seq__18293_18486;
var G__18529 = chunk__18297_18487;
var G__18530 = count__18298_18488;
var G__18531 = (i__18299_18489 + (1));
seq__18293_18486 = G__18528;
chunk__18297_18487 = G__18529;
count__18298_18488 = G__18530;
i__18299_18489 = G__18531;
continue;
}
} else {
var G__18532 = seq__18293_18486;
var G__18533 = chunk__18297_18487;
var G__18534 = count__18298_18488;
var G__18535 = (i__18299_18489 + (1));
seq__18293_18486 = G__18532;
chunk__18297_18487 = G__18533;
count__18298_18488 = G__18534;
i__18299_18489 = G__18535;
continue;
}
} else {
var temp__5804__auto___18536 = cljs.core.seq(seq__18293_18486);
if(temp__5804__auto___18536){
var seq__18293_18537__$1 = temp__5804__auto___18536;
if(cljs.core.chunked_seq_QMARK_(seq__18293_18537__$1)){
var c__5525__auto___18538 = cljs.core.chunk_first(seq__18293_18537__$1);
var G__18539 = cljs.core.chunk_rest(seq__18293_18537__$1);
var G__18540 = c__5525__auto___18538;
var G__18541 = cljs.core.count(c__5525__auto___18538);
var G__18542 = (0);
seq__18293_18486 = G__18539;
chunk__18297_18487 = G__18540;
count__18298_18488 = G__18541;
i__18299_18489 = G__18542;
continue;
} else {
var node_18543 = cljs.core.first(seq__18293_18537__$1);
if(cljs.core.not(node_18543.shadow$old)){
var path_match_18544 = shadow.cljs.devtools.client.browser.match_paths(node_18543.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18544)){
var new_link_18545 = (function (){var G__18336 = node_18543.cloneNode(true);
G__18336.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18544),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18336;
})();
(node_18543.shadow$old = true);

(new_link_18545.onload = ((function (seq__18293_18486,chunk__18297_18487,count__18298_18488,i__18299_18489,seq__18159,chunk__18161,count__18162,i__18163,new_link_18545,path_match_18544,node_18543,seq__18293_18537__$1,temp__5804__auto___18536,path,map__18158,map__18158__$1,msg,updates,reload_info){
return (function (e){
var seq__18337_18546 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18339_18547 = null;
var count__18340_18548 = (0);
var i__18341_18549 = (0);
while(true){
if((i__18341_18549 < count__18340_18548)){
var map__18345_18550 = chunk__18339_18547.cljs$core$IIndexed$_nth$arity$2(null, i__18341_18549);
var map__18345_18551__$1 = cljs.core.__destructure_map(map__18345_18550);
var task_18552 = map__18345_18551__$1;
var fn_str_18553 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18345_18551__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18554 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18345_18551__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18555 = goog.getObjectByName(fn_str_18553,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18554)].join(''));

(fn_obj_18555.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18555.cljs$core$IFn$_invoke$arity$2(path,new_link_18545) : fn_obj_18555.call(null, path,new_link_18545));


var G__18556 = seq__18337_18546;
var G__18557 = chunk__18339_18547;
var G__18558 = count__18340_18548;
var G__18559 = (i__18341_18549 + (1));
seq__18337_18546 = G__18556;
chunk__18339_18547 = G__18557;
count__18340_18548 = G__18558;
i__18341_18549 = G__18559;
continue;
} else {
var temp__5804__auto___18560__$1 = cljs.core.seq(seq__18337_18546);
if(temp__5804__auto___18560__$1){
var seq__18337_18561__$1 = temp__5804__auto___18560__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18337_18561__$1)){
var c__5525__auto___18562 = cljs.core.chunk_first(seq__18337_18561__$1);
var G__18563 = cljs.core.chunk_rest(seq__18337_18561__$1);
var G__18564 = c__5525__auto___18562;
var G__18565 = cljs.core.count(c__5525__auto___18562);
var G__18566 = (0);
seq__18337_18546 = G__18563;
chunk__18339_18547 = G__18564;
count__18340_18548 = G__18565;
i__18341_18549 = G__18566;
continue;
} else {
var map__18346_18567 = cljs.core.first(seq__18337_18561__$1);
var map__18346_18568__$1 = cljs.core.__destructure_map(map__18346_18567);
var task_18569 = map__18346_18568__$1;
var fn_str_18570 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18346_18568__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18571 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18346_18568__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18572 = goog.getObjectByName(fn_str_18570,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18571)].join(''));

(fn_obj_18572.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18572.cljs$core$IFn$_invoke$arity$2(path,new_link_18545) : fn_obj_18572.call(null, path,new_link_18545));


var G__18573 = cljs.core.next(seq__18337_18561__$1);
var G__18574 = null;
var G__18575 = (0);
var G__18576 = (0);
seq__18337_18546 = G__18573;
chunk__18339_18547 = G__18574;
count__18340_18548 = G__18575;
i__18341_18549 = G__18576;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18543);
});})(seq__18293_18486,chunk__18297_18487,count__18298_18488,i__18299_18489,seq__18159,chunk__18161,count__18162,i__18163,new_link_18545,path_match_18544,node_18543,seq__18293_18537__$1,temp__5804__auto___18536,path,map__18158,map__18158__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18544], 0));

goog.dom.insertSiblingAfter(new_link_18545,node_18543);


var G__18577 = cljs.core.next(seq__18293_18537__$1);
var G__18578 = null;
var G__18579 = (0);
var G__18580 = (0);
seq__18293_18486 = G__18577;
chunk__18297_18487 = G__18578;
count__18298_18488 = G__18579;
i__18299_18489 = G__18580;
continue;
} else {
var G__18581 = cljs.core.next(seq__18293_18537__$1);
var G__18582 = null;
var G__18583 = (0);
var G__18584 = (0);
seq__18293_18486 = G__18581;
chunk__18297_18487 = G__18582;
count__18298_18488 = G__18583;
i__18299_18489 = G__18584;
continue;
}
} else {
var G__18585 = cljs.core.next(seq__18293_18537__$1);
var G__18586 = null;
var G__18587 = (0);
var G__18588 = (0);
seq__18293_18486 = G__18585;
chunk__18297_18487 = G__18586;
count__18298_18488 = G__18587;
i__18299_18489 = G__18588;
continue;
}
}
} else {
}
}
break;
}


var G__18589 = seq__18159;
var G__18590 = chunk__18161;
var G__18591 = count__18162;
var G__18592 = (i__18163 + (1));
seq__18159 = G__18589;
chunk__18161 = G__18590;
count__18162 = G__18591;
i__18163 = G__18592;
continue;
} else {
var G__18593 = seq__18159;
var G__18594 = chunk__18161;
var G__18595 = count__18162;
var G__18596 = (i__18163 + (1));
seq__18159 = G__18593;
chunk__18161 = G__18594;
count__18162 = G__18595;
i__18163 = G__18596;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18159);
if(temp__5804__auto__){
var seq__18159__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18159__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18159__$1);
var G__18597 = cljs.core.chunk_rest(seq__18159__$1);
var G__18598 = c__5525__auto__;
var G__18599 = cljs.core.count(c__5525__auto__);
var G__18600 = (0);
seq__18159 = G__18597;
chunk__18161 = G__18598;
count__18162 = G__18599;
i__18163 = G__18600;
continue;
} else {
var path = cljs.core.first(seq__18159__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__18347_18601 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__18351_18602 = null;
var count__18352_18603 = (0);
var i__18353_18604 = (0);
while(true){
if((i__18353_18604 < count__18352_18603)){
var node_18605 = chunk__18351_18602.cljs$core$IIndexed$_nth$arity$2(null, i__18353_18604);
if(cljs.core.not(node_18605.shadow$old)){
var path_match_18606 = shadow.cljs.devtools.client.browser.match_paths(node_18605.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18606)){
var new_link_18607 = (function (){var G__18379 = node_18605.cloneNode(true);
G__18379.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18606),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18379;
})();
(node_18605.shadow$old = true);

(new_link_18607.onload = ((function (seq__18347_18601,chunk__18351_18602,count__18352_18603,i__18353_18604,seq__18159,chunk__18161,count__18162,i__18163,new_link_18607,path_match_18606,node_18605,path,seq__18159__$1,temp__5804__auto__,map__18158,map__18158__$1,msg,updates,reload_info){
return (function (e){
var seq__18380_18608 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18382_18609 = null;
var count__18383_18610 = (0);
var i__18384_18611 = (0);
while(true){
if((i__18384_18611 < count__18383_18610)){
var map__18388_18612 = chunk__18382_18609.cljs$core$IIndexed$_nth$arity$2(null, i__18384_18611);
var map__18388_18613__$1 = cljs.core.__destructure_map(map__18388_18612);
var task_18614 = map__18388_18613__$1;
var fn_str_18615 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18388_18613__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18616 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18388_18613__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18617 = goog.getObjectByName(fn_str_18615,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18616)].join(''));

(fn_obj_18617.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18617.cljs$core$IFn$_invoke$arity$2(path,new_link_18607) : fn_obj_18617.call(null, path,new_link_18607));


var G__18618 = seq__18380_18608;
var G__18619 = chunk__18382_18609;
var G__18620 = count__18383_18610;
var G__18621 = (i__18384_18611 + (1));
seq__18380_18608 = G__18618;
chunk__18382_18609 = G__18619;
count__18383_18610 = G__18620;
i__18384_18611 = G__18621;
continue;
} else {
var temp__5804__auto___18622__$1 = cljs.core.seq(seq__18380_18608);
if(temp__5804__auto___18622__$1){
var seq__18380_18623__$1 = temp__5804__auto___18622__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18380_18623__$1)){
var c__5525__auto___18624 = cljs.core.chunk_first(seq__18380_18623__$1);
var G__18625 = cljs.core.chunk_rest(seq__18380_18623__$1);
var G__18626 = c__5525__auto___18624;
var G__18627 = cljs.core.count(c__5525__auto___18624);
var G__18628 = (0);
seq__18380_18608 = G__18625;
chunk__18382_18609 = G__18626;
count__18383_18610 = G__18627;
i__18384_18611 = G__18628;
continue;
} else {
var map__18389_18629 = cljs.core.first(seq__18380_18623__$1);
var map__18389_18630__$1 = cljs.core.__destructure_map(map__18389_18629);
var task_18631 = map__18389_18630__$1;
var fn_str_18632 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18389_18630__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18633 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18389_18630__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18634 = goog.getObjectByName(fn_str_18632,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18633)].join(''));

(fn_obj_18634.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18634.cljs$core$IFn$_invoke$arity$2(path,new_link_18607) : fn_obj_18634.call(null, path,new_link_18607));


var G__18635 = cljs.core.next(seq__18380_18623__$1);
var G__18636 = null;
var G__18637 = (0);
var G__18638 = (0);
seq__18380_18608 = G__18635;
chunk__18382_18609 = G__18636;
count__18383_18610 = G__18637;
i__18384_18611 = G__18638;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18605);
});})(seq__18347_18601,chunk__18351_18602,count__18352_18603,i__18353_18604,seq__18159,chunk__18161,count__18162,i__18163,new_link_18607,path_match_18606,node_18605,path,seq__18159__$1,temp__5804__auto__,map__18158,map__18158__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18606], 0));

goog.dom.insertSiblingAfter(new_link_18607,node_18605);


var G__18639 = seq__18347_18601;
var G__18640 = chunk__18351_18602;
var G__18641 = count__18352_18603;
var G__18642 = (i__18353_18604 + (1));
seq__18347_18601 = G__18639;
chunk__18351_18602 = G__18640;
count__18352_18603 = G__18641;
i__18353_18604 = G__18642;
continue;
} else {
var G__18643 = seq__18347_18601;
var G__18644 = chunk__18351_18602;
var G__18645 = count__18352_18603;
var G__18646 = (i__18353_18604 + (1));
seq__18347_18601 = G__18643;
chunk__18351_18602 = G__18644;
count__18352_18603 = G__18645;
i__18353_18604 = G__18646;
continue;
}
} else {
var G__18647 = seq__18347_18601;
var G__18648 = chunk__18351_18602;
var G__18649 = count__18352_18603;
var G__18650 = (i__18353_18604 + (1));
seq__18347_18601 = G__18647;
chunk__18351_18602 = G__18648;
count__18352_18603 = G__18649;
i__18353_18604 = G__18650;
continue;
}
} else {
var temp__5804__auto___18651__$1 = cljs.core.seq(seq__18347_18601);
if(temp__5804__auto___18651__$1){
var seq__18347_18652__$1 = temp__5804__auto___18651__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18347_18652__$1)){
var c__5525__auto___18653 = cljs.core.chunk_first(seq__18347_18652__$1);
var G__18654 = cljs.core.chunk_rest(seq__18347_18652__$1);
var G__18655 = c__5525__auto___18653;
var G__18656 = cljs.core.count(c__5525__auto___18653);
var G__18657 = (0);
seq__18347_18601 = G__18654;
chunk__18351_18602 = G__18655;
count__18352_18603 = G__18656;
i__18353_18604 = G__18657;
continue;
} else {
var node_18658 = cljs.core.first(seq__18347_18652__$1);
if(cljs.core.not(node_18658.shadow$old)){
var path_match_18659 = shadow.cljs.devtools.client.browser.match_paths(node_18658.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18659)){
var new_link_18660 = (function (){var G__18390 = node_18658.cloneNode(true);
G__18390.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18659),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18390;
})();
(node_18658.shadow$old = true);

(new_link_18660.onload = ((function (seq__18347_18601,chunk__18351_18602,count__18352_18603,i__18353_18604,seq__18159,chunk__18161,count__18162,i__18163,new_link_18660,path_match_18659,node_18658,seq__18347_18652__$1,temp__5804__auto___18651__$1,path,seq__18159__$1,temp__5804__auto__,map__18158,map__18158__$1,msg,updates,reload_info){
return (function (e){
var seq__18391_18661 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18393_18662 = null;
var count__18394_18663 = (0);
var i__18395_18664 = (0);
while(true){
if((i__18395_18664 < count__18394_18663)){
var map__18399_18665 = chunk__18393_18662.cljs$core$IIndexed$_nth$arity$2(null, i__18395_18664);
var map__18399_18666__$1 = cljs.core.__destructure_map(map__18399_18665);
var task_18667 = map__18399_18666__$1;
var fn_str_18668 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18399_18666__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18669 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18399_18666__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18670 = goog.getObjectByName(fn_str_18668,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18669)].join(''));

(fn_obj_18670.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18670.cljs$core$IFn$_invoke$arity$2(path,new_link_18660) : fn_obj_18670.call(null, path,new_link_18660));


var G__18671 = seq__18391_18661;
var G__18672 = chunk__18393_18662;
var G__18673 = count__18394_18663;
var G__18674 = (i__18395_18664 + (1));
seq__18391_18661 = G__18671;
chunk__18393_18662 = G__18672;
count__18394_18663 = G__18673;
i__18395_18664 = G__18674;
continue;
} else {
var temp__5804__auto___18675__$2 = cljs.core.seq(seq__18391_18661);
if(temp__5804__auto___18675__$2){
var seq__18391_18676__$1 = temp__5804__auto___18675__$2;
if(cljs.core.chunked_seq_QMARK_(seq__18391_18676__$1)){
var c__5525__auto___18677 = cljs.core.chunk_first(seq__18391_18676__$1);
var G__18678 = cljs.core.chunk_rest(seq__18391_18676__$1);
var G__18679 = c__5525__auto___18677;
var G__18680 = cljs.core.count(c__5525__auto___18677);
var G__18681 = (0);
seq__18391_18661 = G__18678;
chunk__18393_18662 = G__18679;
count__18394_18663 = G__18680;
i__18395_18664 = G__18681;
continue;
} else {
var map__18400_18682 = cljs.core.first(seq__18391_18676__$1);
var map__18400_18683__$1 = cljs.core.__destructure_map(map__18400_18682);
var task_18684 = map__18400_18683__$1;
var fn_str_18685 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18400_18683__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18686 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18400_18683__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18687 = goog.getObjectByName(fn_str_18685,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18686)].join(''));

(fn_obj_18687.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18687.cljs$core$IFn$_invoke$arity$2(path,new_link_18660) : fn_obj_18687.call(null, path,new_link_18660));


var G__18688 = cljs.core.next(seq__18391_18676__$1);
var G__18689 = null;
var G__18690 = (0);
var G__18691 = (0);
seq__18391_18661 = G__18688;
chunk__18393_18662 = G__18689;
count__18394_18663 = G__18690;
i__18395_18664 = G__18691;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18658);
});})(seq__18347_18601,chunk__18351_18602,count__18352_18603,i__18353_18604,seq__18159,chunk__18161,count__18162,i__18163,new_link_18660,path_match_18659,node_18658,seq__18347_18652__$1,temp__5804__auto___18651__$1,path,seq__18159__$1,temp__5804__auto__,map__18158,map__18158__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18659], 0));

goog.dom.insertSiblingAfter(new_link_18660,node_18658);


var G__18692 = cljs.core.next(seq__18347_18652__$1);
var G__18693 = null;
var G__18694 = (0);
var G__18695 = (0);
seq__18347_18601 = G__18692;
chunk__18351_18602 = G__18693;
count__18352_18603 = G__18694;
i__18353_18604 = G__18695;
continue;
} else {
var G__18696 = cljs.core.next(seq__18347_18652__$1);
var G__18697 = null;
var G__18698 = (0);
var G__18699 = (0);
seq__18347_18601 = G__18696;
chunk__18351_18602 = G__18697;
count__18352_18603 = G__18698;
i__18353_18604 = G__18699;
continue;
}
} else {
var G__18700 = cljs.core.next(seq__18347_18652__$1);
var G__18701 = null;
var G__18702 = (0);
var G__18703 = (0);
seq__18347_18601 = G__18700;
chunk__18351_18602 = G__18701;
count__18352_18603 = G__18702;
i__18353_18604 = G__18703;
continue;
}
}
} else {
}
}
break;
}


var G__18704 = cljs.core.next(seq__18159__$1);
var G__18705 = null;
var G__18706 = (0);
var G__18707 = (0);
seq__18159 = G__18704;
chunk__18161 = G__18705;
count__18162 = G__18706;
i__18163 = G__18707;
continue;
} else {
var G__18708 = cljs.core.next(seq__18159__$1);
var G__18709 = null;
var G__18710 = (0);
var G__18711 = (0);
seq__18159 = G__18708;
chunk__18161 = G__18709;
count__18162 = G__18710;
i__18163 = G__18711;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$2 = (function (this$,code){
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(code);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$3 = (function (this$,ns,p__18401){
var map__18402 = p__18401;
var map__18402__$1 = cljs.core.__destructure_map(map__18402);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18402__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(js);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__18403,done,error){
var map__18404 = p__18403;
var map__18404__$1 = cljs.core.__destructure_map(map__18404);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18404__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null, ));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__18405,done,error){
var map__18406 = p__18405;
var map__18406__$1 = cljs.core.__destructure_map(map__18406);
var msg = map__18406__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18406__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18406__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18406__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__18407){
var map__18408 = p__18407;
var map__18408__$1 = cljs.core.__destructure_map(map__18408);
var src = map__18408__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18408__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5000__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5000__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__18409 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__18409) : done.call(null, G__18409));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__18410){
var map__18411 = p__18410;
var map__18411__$1 = cljs.core.__destructure_map(map__18411);
var msg__$1 = map__18411__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18411__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null, sources_to_load));
}catch (e18412){var ex = e18412;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null, ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__18413){
var map__18414 = p__18413;
var map__18414__$1 = cljs.core.__destructure_map(map__18414);
var env = map__18414__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18414__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__18415){
var map__18416 = p__18415;
var map__18416__$1 = cljs.core.__destructure_map(map__18416);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18416__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18416__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__18417){
var map__18418 = p__18417;
var map__18418__$1 = cljs.core.__destructure_map(map__18418);
var svc = map__18418__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18418__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
