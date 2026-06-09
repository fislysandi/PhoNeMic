goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12471 = (function (f,blockable,meta12472){
this.f = f;
this.blockable = blockable;
this.meta12472 = meta12472;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12471.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12473,meta12472__$1){
var self__ = this;
var _12473__$1 = this;
return (new cljs.core.async.t_cljs$core$async12471(self__.f,self__.blockable,meta12472__$1));
}));

(cljs.core.async.t_cljs$core$async12471.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12473){
var self__ = this;
var _12473__$1 = this;
return self__.meta12472;
}));

(cljs.core.async.t_cljs$core$async12471.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12471.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12471.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async12471.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async12471.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta12472","meta12472",-1451127296,null)], null);
}));

(cljs.core.async.t_cljs$core$async12471.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12471.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12471");

(cljs.core.async.t_cljs$core$async12471.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12471");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12471.
 */
cljs.core.async.__GT_t_cljs$core$async12471 = (function cljs$core$async$__GT_t_cljs$core$async12471(f,blockable,meta12472){
return (new cljs.core.async.t_cljs$core$async12471(f,blockable,meta12472));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__12464 = arguments.length;
switch (G__12464) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async12471(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__12480 = arguments.length;
switch (G__12480) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__12482 = arguments.length;
switch (G__12482) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__12485 = arguments.length;
switch (G__12485) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_14431 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_14431) : fn1.call(null, val_14431));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_14431) : fn1.call(null, val_14431));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__12489 = arguments.length;
switch (G__12489) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5802__auto__)){
var ret = temp__5802__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5802__auto__)){
var retb = temp__5802__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null, ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null, ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5593__auto___14439 = n;
var x_14440 = (0);
while(true){
if((x_14440 < n__5593__auto___14439)){
(a[x_14440] = x_14440);

var G__14441 = (x_14440 + (1));
x_14440 = G__14441;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12491 = (function (flag,meta12492){
this.flag = flag;
this.meta12492 = meta12492;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12491.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12493,meta12492__$1){
var self__ = this;
var _12493__$1 = this;
return (new cljs.core.async.t_cljs$core$async12491(self__.flag,meta12492__$1));
}));

(cljs.core.async.t_cljs$core$async12491.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12493){
var self__ = this;
var _12493__$1 = this;
return self__.meta12492;
}));

(cljs.core.async.t_cljs$core$async12491.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12491.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async12491.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12491.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async12491.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta12492","meta12492",-197098436,null)], null);
}));

(cljs.core.async.t_cljs$core$async12491.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12491.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12491");

(cljs.core.async.t_cljs$core$async12491.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12491");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12491.
 */
cljs.core.async.__GT_t_cljs$core$async12491 = (function cljs$core$async$__GT_t_cljs$core$async12491(flag,meta12492){
return (new cljs.core.async.t_cljs$core$async12491(flag,meta12492));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async12491(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12494 = (function (flag,cb,meta12495){
this.flag = flag;
this.cb = cb;
this.meta12495 = meta12495;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12494.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12496,meta12495__$1){
var self__ = this;
var _12496__$1 = this;
return (new cljs.core.async.t_cljs$core$async12494(self__.flag,self__.cb,meta12495__$1));
}));

(cljs.core.async.t_cljs$core$async12494.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12496){
var self__ = this;
var _12496__$1 = this;
return self__.meta12495;
}));

(cljs.core.async.t_cljs$core$async12494.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12494.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async12494.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12494.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async12494.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta12495","meta12495",-1715911532,null)], null);
}));

(cljs.core.async.t_cljs$core$async12494.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12494.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12494");

(cljs.core.async.t_cljs$core$async12494.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12494");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12494.
 */
cljs.core.async.__GT_t_cljs$core$async12494 = (function cljs$core$async$__GT_t_cljs$core$async12494(flag,cb,meta12495){
return (new cljs.core.async.t_cljs$core$async12494(flag,cb,meta12495));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async12494(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var n = cljs.core.count(ports);
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null, (0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null, (1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,n,idxs,priority){
return (function (p1__12497_SHARP_){
var G__12499 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__12497_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__12499) : fret.call(null, G__12499));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__12498_SHARP_){
var G__12500 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__12498_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__12500) : fret.call(null, G__12500));
});})(i,idx,port,wport,flag,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5002__auto__ = wport;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return port;
}
})()], null));
} else {
var G__14447 = (i + (1));
i = G__14447;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5002__auto__ = ret;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5804__auto__ = (function (){var and__5000__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null, );
if(cljs.core.truth_(and__5000__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null, );
} else {
return and__5000__auto__;
}
})();
if(cljs.core.truth_(temp__5804__auto__)){
var got = temp__5804__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___14448 = arguments.length;
var i__5727__auto___14449 = (0);
while(true){
if((i__5727__auto___14449 < len__5726__auto___14448)){
args__5732__auto__.push((arguments[i__5727__auto___14449]));

var G__14450 = (i__5727__auto___14449 + (1));
i__5727__auto___14449 = G__14450;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__12503){
var map__12504 = p__12503;
var map__12504__$1 = cljs.core.__destructure_map(map__12504);
var opts = map__12504__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq12501){
var G__12502 = cljs.core.first(seq12501);
var seq12501__$1 = cljs.core.next(seq12501);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__12502,seq12501__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__12506 = arguments.length;
switch (G__12506) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__12403__auto___14452 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_12530){
var state_val_12531 = (state_12530[(1)]);
if((state_val_12531 === (7))){
var inst_12526 = (state_12530[(2)]);
var state_12530__$1 = state_12530;
var statearr_12532_14453 = state_12530__$1;
(statearr_12532_14453[(2)] = inst_12526);

(statearr_12532_14453[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12531 === (1))){
var state_12530__$1 = state_12530;
var statearr_12533_14454 = state_12530__$1;
(statearr_12533_14454[(2)] = null);

(statearr_12533_14454[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12531 === (4))){
var inst_12509 = (state_12530[(7)]);
var inst_12509__$1 = (state_12530[(2)]);
var inst_12510 = (inst_12509__$1 == null);
var state_12530__$1 = (function (){var statearr_12534 = state_12530;
(statearr_12534[(7)] = inst_12509__$1);

return statearr_12534;
})();
if(cljs.core.truth_(inst_12510)){
var statearr_12535_14455 = state_12530__$1;
(statearr_12535_14455[(1)] = (5));

} else {
var statearr_12536_14456 = state_12530__$1;
(statearr_12536_14456[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12531 === (13))){
var state_12530__$1 = state_12530;
var statearr_12537_14457 = state_12530__$1;
(statearr_12537_14457[(2)] = null);

(statearr_12537_14457[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12531 === (6))){
var inst_12509 = (state_12530[(7)]);
var state_12530__$1 = state_12530;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_12530__$1,(11),to,inst_12509);
} else {
if((state_val_12531 === (3))){
var inst_12528 = (state_12530[(2)]);
var state_12530__$1 = state_12530;
return cljs.core.async.impl.ioc_helpers.return_chan(state_12530__$1,inst_12528);
} else {
if((state_val_12531 === (12))){
var state_12530__$1 = state_12530;
var statearr_12538_14458 = state_12530__$1;
(statearr_12538_14458[(2)] = null);

(statearr_12538_14458[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12531 === (2))){
var state_12530__$1 = state_12530;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_12530__$1,(4),from);
} else {
if((state_val_12531 === (11))){
var inst_12519 = (state_12530[(2)]);
var state_12530__$1 = state_12530;
if(cljs.core.truth_(inst_12519)){
var statearr_12539_14459 = state_12530__$1;
(statearr_12539_14459[(1)] = (12));

} else {
var statearr_12540_14460 = state_12530__$1;
(statearr_12540_14460[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12531 === (9))){
var state_12530__$1 = state_12530;
var statearr_12541_14461 = state_12530__$1;
(statearr_12541_14461[(2)] = null);

(statearr_12541_14461[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12531 === (5))){
var state_12530__$1 = state_12530;
if(cljs.core.truth_(close_QMARK_)){
var statearr_12542_14462 = state_12530__$1;
(statearr_12542_14462[(1)] = (8));

} else {
var statearr_12543_14463 = state_12530__$1;
(statearr_12543_14463[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12531 === (14))){
var inst_12524 = (state_12530[(2)]);
var state_12530__$1 = state_12530;
var statearr_12544_14464 = state_12530__$1;
(statearr_12544_14464[(2)] = inst_12524);

(statearr_12544_14464[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12531 === (10))){
var inst_12516 = (state_12530[(2)]);
var state_12530__$1 = state_12530;
var statearr_12545_14465 = state_12530__$1;
(statearr_12545_14465[(2)] = inst_12516);

(statearr_12545_14465[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12531 === (8))){
var inst_12513 = cljs.core.async.close_BANG_(to);
var state_12530__$1 = state_12530;
var statearr_12546_14466 = state_12530__$1;
(statearr_12546_14466[(2)] = inst_12513);

(statearr_12546_14466[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12298__auto__ = null;
var cljs$core$async$state_machine__12298__auto____0 = (function (){
var statearr_12547 = [null,null,null,null,null,null,null,null];
(statearr_12547[(0)] = cljs$core$async$state_machine__12298__auto__);

(statearr_12547[(1)] = (1));

return statearr_12547;
});
var cljs$core$async$state_machine__12298__auto____1 = (function (state_12530){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_12530);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e12548){var ex__12301__auto__ = e12548;
var statearr_12549_14467 = state_12530;
(statearr_12549_14467[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_12530[(4)]))){
var statearr_12550_14468 = state_12530;
(statearr_12550_14468[(1)] = cljs.core.first((state_12530[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14469 = state_12530;
state_12530 = G__14469;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$state_machine__12298__auto__ = function(state_12530){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12298__auto____1.call(this,state_12530);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12298__auto____0;
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12298__auto____1;
return cljs$core$async$state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_12551 = f__12404__auto__();
(statearr_12551[(6)] = c__12403__auto___14452);

return statearr_12551;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__12552){
var vec__12553 = p__12552;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12553,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12553,(1),null);
var job = vec__12553;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__12403__auto___14470 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_12560){
var state_val_12561 = (state_12560[(1)]);
if((state_val_12561 === (1))){
var state_12560__$1 = state_12560;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_12560__$1,(2),res,v);
} else {
if((state_val_12561 === (2))){
var inst_12557 = (state_12560[(2)]);
var inst_12558 = cljs.core.async.close_BANG_(res);
var state_12560__$1 = (function (){var statearr_12562 = state_12560;
(statearr_12562[(7)] = inst_12557);

return statearr_12562;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_12560__$1,inst_12558);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0 = (function (){
var statearr_12563 = [null,null,null,null,null,null,null,null];
(statearr_12563[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__);

(statearr_12563[(1)] = (1));

return statearr_12563;
});
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1 = (function (state_12560){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_12560);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e12564){var ex__12301__auto__ = e12564;
var statearr_12565_14471 = state_12560;
(statearr_12565_14471[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_12560[(4)]))){
var statearr_12566_14472 = state_12560;
(statearr_12566_14472[(1)] = cljs.core.first((state_12560[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14473 = state_12560;
state_12560 = G__14473;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__ = function(state_12560){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1.call(this,state_12560);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_12571 = f__12404__auto__();
(statearr_12571[(6)] = c__12403__auto___14470);

return statearr_12571;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__12572){
var vec__12573 = p__12572;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12573,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12573,(1),null);
var job = vec__12573;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null, v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5593__auto___14475 = n;
var __14476 = (0);
while(true){
if((__14476 < n__5593__auto___14475)){
var G__12576_14477 = type;
var G__12576_14478__$1 = (((G__12576_14477 instanceof cljs.core.Keyword))?G__12576_14477.fqn:null);
switch (G__12576_14478__$1) {
case "compute":
var c__12403__auto___14480 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__14476,c__12403__auto___14480,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async){
return (function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = ((function (__14476,c__12403__auto___14480,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async){
return (function (state_12589){
var state_val_12590 = (state_12589[(1)]);
if((state_val_12590 === (1))){
var state_12589__$1 = state_12589;
var statearr_12591_14484 = state_12589__$1;
(statearr_12591_14484[(2)] = null);

(statearr_12591_14484[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12590 === (2))){
var state_12589__$1 = state_12589;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_12589__$1,(4),jobs);
} else {
if((state_val_12590 === (3))){
var inst_12587 = (state_12589[(2)]);
var state_12589__$1 = state_12589;
return cljs.core.async.impl.ioc_helpers.return_chan(state_12589__$1,inst_12587);
} else {
if((state_val_12590 === (4))){
var inst_12579 = (state_12589[(2)]);
var inst_12580 = process__$1(inst_12579);
var state_12589__$1 = state_12589;
if(cljs.core.truth_(inst_12580)){
var statearr_12592_14485 = state_12589__$1;
(statearr_12592_14485[(1)] = (5));

} else {
var statearr_12593_14486 = state_12589__$1;
(statearr_12593_14486[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12590 === (5))){
var state_12589__$1 = state_12589;
var statearr_12594_14487 = state_12589__$1;
(statearr_12594_14487[(2)] = null);

(statearr_12594_14487[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12590 === (6))){
var state_12589__$1 = state_12589;
var statearr_12595_14488 = state_12589__$1;
(statearr_12595_14488[(2)] = null);

(statearr_12595_14488[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12590 === (7))){
var inst_12585 = (state_12589[(2)]);
var state_12589__$1 = state_12589;
var statearr_12596_14489 = state_12589__$1;
(statearr_12596_14489[(2)] = inst_12585);

(statearr_12596_14489[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__14476,c__12403__auto___14480,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async))
;
return ((function (__14476,switch__12297__auto__,c__12403__auto___14480,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0 = (function (){
var statearr_12597 = [null,null,null,null,null,null,null];
(statearr_12597[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__);

(statearr_12597[(1)] = (1));

return statearr_12597;
});
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1 = (function (state_12589){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_12589);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e12598){var ex__12301__auto__ = e12598;
var statearr_12599_14490 = state_12589;
(statearr_12599_14490[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_12589[(4)]))){
var statearr_12600_14491 = state_12589;
(statearr_12600_14491[(1)] = cljs.core.first((state_12589[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14492 = state_12589;
state_12589 = G__14492;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__ = function(state_12589){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1.call(this,state_12589);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__;
})()
;})(__14476,switch__12297__auto__,c__12403__auto___14480,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async))
})();
var state__12405__auto__ = (function (){var statearr_12601 = f__12404__auto__();
(statearr_12601[(6)] = c__12403__auto___14480);

return statearr_12601;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
});})(__14476,c__12403__auto___14480,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async))
);


break;
case "async":
var c__12403__auto___14493 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__14476,c__12403__auto___14493,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async){
return (function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = ((function (__14476,c__12403__auto___14493,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async){
return (function (state_12614){
var state_val_12615 = (state_12614[(1)]);
if((state_val_12615 === (1))){
var state_12614__$1 = state_12614;
var statearr_12616_14494 = state_12614__$1;
(statearr_12616_14494[(2)] = null);

(statearr_12616_14494[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12615 === (2))){
var state_12614__$1 = state_12614;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_12614__$1,(4),jobs);
} else {
if((state_val_12615 === (3))){
var inst_12612 = (state_12614[(2)]);
var state_12614__$1 = state_12614;
return cljs.core.async.impl.ioc_helpers.return_chan(state_12614__$1,inst_12612);
} else {
if((state_val_12615 === (4))){
var inst_12604 = (state_12614[(2)]);
var inst_12605 = async(inst_12604);
var state_12614__$1 = state_12614;
if(cljs.core.truth_(inst_12605)){
var statearr_12617_14495 = state_12614__$1;
(statearr_12617_14495[(1)] = (5));

} else {
var statearr_12618_14496 = state_12614__$1;
(statearr_12618_14496[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12615 === (5))){
var state_12614__$1 = state_12614;
var statearr_12620_14497 = state_12614__$1;
(statearr_12620_14497[(2)] = null);

(statearr_12620_14497[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12615 === (6))){
var state_12614__$1 = state_12614;
var statearr_12622_14498 = state_12614__$1;
(statearr_12622_14498[(2)] = null);

(statearr_12622_14498[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12615 === (7))){
var inst_12610 = (state_12614[(2)]);
var state_12614__$1 = state_12614;
var statearr_12623_14499 = state_12614__$1;
(statearr_12623_14499[(2)] = inst_12610);

(statearr_12623_14499[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__14476,c__12403__auto___14493,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async))
;
return ((function (__14476,switch__12297__auto__,c__12403__auto___14493,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0 = (function (){
var statearr_12624 = [null,null,null,null,null,null,null];
(statearr_12624[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__);

(statearr_12624[(1)] = (1));

return statearr_12624;
});
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1 = (function (state_12614){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_12614);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e12625){var ex__12301__auto__ = e12625;
var statearr_12626_14500 = state_12614;
(statearr_12626_14500[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_12614[(4)]))){
var statearr_12627_14501 = state_12614;
(statearr_12627_14501[(1)] = cljs.core.first((state_12614[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14502 = state_12614;
state_12614 = G__14502;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__ = function(state_12614){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1.call(this,state_12614);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__;
})()
;})(__14476,switch__12297__auto__,c__12403__auto___14493,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async))
})();
var state__12405__auto__ = (function (){var statearr_12628 = f__12404__auto__();
(statearr_12628[(6)] = c__12403__auto___14493);

return statearr_12628;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
});})(__14476,c__12403__auto___14493,G__12576_14477,G__12576_14478__$1,n__5593__auto___14475,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__12576_14478__$1)].join('')));

}

var G__14504 = (__14476 + (1));
__14476 = G__14504;
continue;
} else {
}
break;
}

var c__12403__auto___14505 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_12650){
var state_val_12651 = (state_12650[(1)]);
if((state_val_12651 === (7))){
var inst_12646 = (state_12650[(2)]);
var state_12650__$1 = state_12650;
var statearr_12652_14506 = state_12650__$1;
(statearr_12652_14506[(2)] = inst_12646);

(statearr_12652_14506[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12651 === (1))){
var state_12650__$1 = state_12650;
var statearr_12653_14507 = state_12650__$1;
(statearr_12653_14507[(2)] = null);

(statearr_12653_14507[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12651 === (4))){
var inst_12631 = (state_12650[(7)]);
var inst_12631__$1 = (state_12650[(2)]);
var inst_12632 = (inst_12631__$1 == null);
var state_12650__$1 = (function (){var statearr_12658 = state_12650;
(statearr_12658[(7)] = inst_12631__$1);

return statearr_12658;
})();
if(cljs.core.truth_(inst_12632)){
var statearr_12659_14508 = state_12650__$1;
(statearr_12659_14508[(1)] = (5));

} else {
var statearr_12660_14509 = state_12650__$1;
(statearr_12660_14509[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12651 === (6))){
var inst_12636 = (state_12650[(8)]);
var inst_12631 = (state_12650[(7)]);
var inst_12636__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_12637 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_12638 = [inst_12631,inst_12636__$1];
var inst_12639 = (new cljs.core.PersistentVector(null,2,(5),inst_12637,inst_12638,null));
var state_12650__$1 = (function (){var statearr_12661 = state_12650;
(statearr_12661[(8)] = inst_12636__$1);

return statearr_12661;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_12650__$1,(8),jobs,inst_12639);
} else {
if((state_val_12651 === (3))){
var inst_12648 = (state_12650[(2)]);
var state_12650__$1 = state_12650;
return cljs.core.async.impl.ioc_helpers.return_chan(state_12650__$1,inst_12648);
} else {
if((state_val_12651 === (2))){
var state_12650__$1 = state_12650;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_12650__$1,(4),from);
} else {
if((state_val_12651 === (9))){
var inst_12643 = (state_12650[(2)]);
var state_12650__$1 = (function (){var statearr_12662 = state_12650;
(statearr_12662[(9)] = inst_12643);

return statearr_12662;
})();
var statearr_12663_14510 = state_12650__$1;
(statearr_12663_14510[(2)] = null);

(statearr_12663_14510[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12651 === (5))){
var inst_12634 = cljs.core.async.close_BANG_(jobs);
var state_12650__$1 = state_12650;
var statearr_12664_14511 = state_12650__$1;
(statearr_12664_14511[(2)] = inst_12634);

(statearr_12664_14511[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12651 === (8))){
var inst_12636 = (state_12650[(8)]);
var inst_12641 = (state_12650[(2)]);
var state_12650__$1 = (function (){var statearr_12665 = state_12650;
(statearr_12665[(10)] = inst_12641);

return statearr_12665;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_12650__$1,(9),results,inst_12636);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0 = (function (){
var statearr_12666 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_12666[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__);

(statearr_12666[(1)] = (1));

return statearr_12666;
});
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1 = (function (state_12650){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_12650);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e12667){var ex__12301__auto__ = e12667;
var statearr_12668_14514 = state_12650;
(statearr_12668_14514[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_12650[(4)]))){
var statearr_12669_14515 = state_12650;
(statearr_12669_14515[(1)] = cljs.core.first((state_12650[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14516 = state_12650;
state_12650 = G__14516;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__ = function(state_12650){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1.call(this,state_12650);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_12670 = f__12404__auto__();
(statearr_12670[(6)] = c__12403__auto___14505);

return statearr_12670;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


var c__12403__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_12712){
var state_val_12713 = (state_12712[(1)]);
if((state_val_12713 === (7))){
var inst_12708 = (state_12712[(2)]);
var state_12712__$1 = state_12712;
var statearr_12714_14517 = state_12712__$1;
(statearr_12714_14517[(2)] = inst_12708);

(statearr_12714_14517[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (20))){
var state_12712__$1 = state_12712;
var statearr_12715_14518 = state_12712__$1;
(statearr_12715_14518[(2)] = null);

(statearr_12715_14518[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (1))){
var state_12712__$1 = state_12712;
var statearr_12716_14519 = state_12712__$1;
(statearr_12716_14519[(2)] = null);

(statearr_12716_14519[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (4))){
var inst_12673 = (state_12712[(7)]);
var inst_12673__$1 = (state_12712[(2)]);
var inst_12678 = (inst_12673__$1 == null);
var state_12712__$1 = (function (){var statearr_12717 = state_12712;
(statearr_12717[(7)] = inst_12673__$1);

return statearr_12717;
})();
if(cljs.core.truth_(inst_12678)){
var statearr_12718_14520 = state_12712__$1;
(statearr_12718_14520[(1)] = (5));

} else {
var statearr_12719_14521 = state_12712__$1;
(statearr_12719_14521[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (15))){
var inst_12690 = (state_12712[(8)]);
var state_12712__$1 = state_12712;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_12712__$1,(18),to,inst_12690);
} else {
if((state_val_12713 === (21))){
var inst_12703 = (state_12712[(2)]);
var state_12712__$1 = state_12712;
var statearr_12724_14522 = state_12712__$1;
(statearr_12724_14522[(2)] = inst_12703);

(statearr_12724_14522[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (13))){
var inst_12705 = (state_12712[(2)]);
var state_12712__$1 = (function (){var statearr_12725 = state_12712;
(statearr_12725[(9)] = inst_12705);

return statearr_12725;
})();
var statearr_12726_14523 = state_12712__$1;
(statearr_12726_14523[(2)] = null);

(statearr_12726_14523[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (6))){
var inst_12673 = (state_12712[(7)]);
var state_12712__$1 = state_12712;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_12712__$1,(11),inst_12673);
} else {
if((state_val_12713 === (17))){
var inst_12698 = (state_12712[(2)]);
var state_12712__$1 = state_12712;
if(cljs.core.truth_(inst_12698)){
var statearr_12727_14524 = state_12712__$1;
(statearr_12727_14524[(1)] = (19));

} else {
var statearr_12728_14525 = state_12712__$1;
(statearr_12728_14525[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (3))){
var inst_12710 = (state_12712[(2)]);
var state_12712__$1 = state_12712;
return cljs.core.async.impl.ioc_helpers.return_chan(state_12712__$1,inst_12710);
} else {
if((state_val_12713 === (12))){
var inst_12687 = (state_12712[(10)]);
var state_12712__$1 = state_12712;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_12712__$1,(14),inst_12687);
} else {
if((state_val_12713 === (2))){
var state_12712__$1 = state_12712;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_12712__$1,(4),results);
} else {
if((state_val_12713 === (19))){
var state_12712__$1 = state_12712;
var statearr_12729_14526 = state_12712__$1;
(statearr_12729_14526[(2)] = null);

(statearr_12729_14526[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (11))){
var inst_12687 = (state_12712[(2)]);
var state_12712__$1 = (function (){var statearr_12730 = state_12712;
(statearr_12730[(10)] = inst_12687);

return statearr_12730;
})();
var statearr_12731_14527 = state_12712__$1;
(statearr_12731_14527[(2)] = null);

(statearr_12731_14527[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (9))){
var state_12712__$1 = state_12712;
var statearr_12732_14528 = state_12712__$1;
(statearr_12732_14528[(2)] = null);

(statearr_12732_14528[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (5))){
var state_12712__$1 = state_12712;
if(cljs.core.truth_(close_QMARK_)){
var statearr_12733_14529 = state_12712__$1;
(statearr_12733_14529[(1)] = (8));

} else {
var statearr_12734_14530 = state_12712__$1;
(statearr_12734_14530[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (14))){
var inst_12690 = (state_12712[(8)]);
var inst_12692 = (state_12712[(11)]);
var inst_12690__$1 = (state_12712[(2)]);
var inst_12691 = (inst_12690__$1 == null);
var inst_12692__$1 = cljs.core.not(inst_12691);
var state_12712__$1 = (function (){var statearr_12735 = state_12712;
(statearr_12735[(8)] = inst_12690__$1);

(statearr_12735[(11)] = inst_12692__$1);

return statearr_12735;
})();
if(inst_12692__$1){
var statearr_12736_14531 = state_12712__$1;
(statearr_12736_14531[(1)] = (15));

} else {
var statearr_12737_14532 = state_12712__$1;
(statearr_12737_14532[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (16))){
var inst_12692 = (state_12712[(11)]);
var state_12712__$1 = state_12712;
var statearr_12738_14533 = state_12712__$1;
(statearr_12738_14533[(2)] = inst_12692);

(statearr_12738_14533[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (10))){
var inst_12684 = (state_12712[(2)]);
var state_12712__$1 = state_12712;
var statearr_12739_14534 = state_12712__$1;
(statearr_12739_14534[(2)] = inst_12684);

(statearr_12739_14534[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (18))){
var inst_12695 = (state_12712[(2)]);
var state_12712__$1 = state_12712;
var statearr_12740_14535 = state_12712__$1;
(statearr_12740_14535[(2)] = inst_12695);

(statearr_12740_14535[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12713 === (8))){
var inst_12681 = cljs.core.async.close_BANG_(to);
var state_12712__$1 = state_12712;
var statearr_12741_14536 = state_12712__$1;
(statearr_12741_14536[(2)] = inst_12681);

(statearr_12741_14536[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0 = (function (){
var statearr_12743 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_12743[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__);

(statearr_12743[(1)] = (1));

return statearr_12743;
});
var cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1 = (function (state_12712){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_12712);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e12744){var ex__12301__auto__ = e12744;
var statearr_12745_14540 = state_12712;
(statearr_12745_14540[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_12712[(4)]))){
var statearr_12746_14541 = state_12712;
(statearr_12746_14541[(1)] = cljs.core.first((state_12712[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14542 = state_12712;
state_12712 = G__14542;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__ = function(state_12712){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1.call(this,state_12712);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__12298__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_12748 = f__12404__auto__();
(statearr_12748[(6)] = c__12403__auto__);

return statearr_12748;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));

return c__12403__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__12750 = arguments.length;
switch (G__12750) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__12764 = arguments.length;
switch (G__12764) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__12772 = arguments.length;
switch (G__12772) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__12403__auto___14546 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_12798){
var state_val_12799 = (state_12798[(1)]);
if((state_val_12799 === (7))){
var inst_12794 = (state_12798[(2)]);
var state_12798__$1 = state_12798;
var statearr_12800_14547 = state_12798__$1;
(statearr_12800_14547[(2)] = inst_12794);

(statearr_12800_14547[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12799 === (1))){
var state_12798__$1 = state_12798;
var statearr_12802_14548 = state_12798__$1;
(statearr_12802_14548[(2)] = null);

(statearr_12802_14548[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12799 === (4))){
var inst_12775 = (state_12798[(7)]);
var inst_12775__$1 = (state_12798[(2)]);
var inst_12776 = (inst_12775__$1 == null);
var state_12798__$1 = (function (){var statearr_12804 = state_12798;
(statearr_12804[(7)] = inst_12775__$1);

return statearr_12804;
})();
if(cljs.core.truth_(inst_12776)){
var statearr_12805_14552 = state_12798__$1;
(statearr_12805_14552[(1)] = (5));

} else {
var statearr_12806_14553 = state_12798__$1;
(statearr_12806_14553[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12799 === (13))){
var state_12798__$1 = state_12798;
var statearr_12807_14554 = state_12798__$1;
(statearr_12807_14554[(2)] = null);

(statearr_12807_14554[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12799 === (6))){
var inst_12775 = (state_12798[(7)]);
var inst_12781 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_12775) : p.call(null, inst_12775));
var state_12798__$1 = state_12798;
if(cljs.core.truth_(inst_12781)){
var statearr_12808_14555 = state_12798__$1;
(statearr_12808_14555[(1)] = (9));

} else {
var statearr_12809_14556 = state_12798__$1;
(statearr_12809_14556[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12799 === (3))){
var inst_12796 = (state_12798[(2)]);
var state_12798__$1 = state_12798;
return cljs.core.async.impl.ioc_helpers.return_chan(state_12798__$1,inst_12796);
} else {
if((state_val_12799 === (12))){
var state_12798__$1 = state_12798;
var statearr_12813_14557 = state_12798__$1;
(statearr_12813_14557[(2)] = null);

(statearr_12813_14557[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12799 === (2))){
var state_12798__$1 = state_12798;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_12798__$1,(4),ch);
} else {
if((state_val_12799 === (11))){
var inst_12775 = (state_12798[(7)]);
var inst_12785 = (state_12798[(2)]);
var state_12798__$1 = state_12798;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_12798__$1,(8),inst_12785,inst_12775);
} else {
if((state_val_12799 === (9))){
var state_12798__$1 = state_12798;
var statearr_12814_14558 = state_12798__$1;
(statearr_12814_14558[(2)] = tc);

(statearr_12814_14558[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12799 === (5))){
var inst_12778 = cljs.core.async.close_BANG_(tc);
var inst_12779 = cljs.core.async.close_BANG_(fc);
var state_12798__$1 = (function (){var statearr_12815 = state_12798;
(statearr_12815[(8)] = inst_12778);

return statearr_12815;
})();
var statearr_12816_14559 = state_12798__$1;
(statearr_12816_14559[(2)] = inst_12779);

(statearr_12816_14559[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12799 === (14))){
var inst_12792 = (state_12798[(2)]);
var state_12798__$1 = state_12798;
var statearr_12817_14560 = state_12798__$1;
(statearr_12817_14560[(2)] = inst_12792);

(statearr_12817_14560[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12799 === (10))){
var state_12798__$1 = state_12798;
var statearr_12818_14561 = state_12798__$1;
(statearr_12818_14561[(2)] = fc);

(statearr_12818_14561[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12799 === (8))){
var inst_12787 = (state_12798[(2)]);
var state_12798__$1 = state_12798;
if(cljs.core.truth_(inst_12787)){
var statearr_12819_14562 = state_12798__$1;
(statearr_12819_14562[(1)] = (12));

} else {
var statearr_12820_14563 = state_12798__$1;
(statearr_12820_14563[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12298__auto__ = null;
var cljs$core$async$state_machine__12298__auto____0 = (function (){
var statearr_12821 = [null,null,null,null,null,null,null,null,null];
(statearr_12821[(0)] = cljs$core$async$state_machine__12298__auto__);

(statearr_12821[(1)] = (1));

return statearr_12821;
});
var cljs$core$async$state_machine__12298__auto____1 = (function (state_12798){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_12798);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e12822){var ex__12301__auto__ = e12822;
var statearr_12823_14564 = state_12798;
(statearr_12823_14564[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_12798[(4)]))){
var statearr_12824_14565 = state_12798;
(statearr_12824_14565[(1)] = cljs.core.first((state_12798[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14566 = state_12798;
state_12798 = G__14566;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$state_machine__12298__auto__ = function(state_12798){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12298__auto____1.call(this,state_12798);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12298__auto____0;
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12298__auto____1;
return cljs$core$async$state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_12825 = f__12404__auto__();
(statearr_12825[(6)] = c__12403__auto___14546);

return statearr_12825;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__12403__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_12847){
var state_val_12848 = (state_12847[(1)]);
if((state_val_12848 === (7))){
var inst_12843 = (state_12847[(2)]);
var state_12847__$1 = state_12847;
var statearr_12849_14571 = state_12847__$1;
(statearr_12849_14571[(2)] = inst_12843);

(statearr_12849_14571[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12848 === (1))){
var inst_12826 = init;
var inst_12827 = inst_12826;
var state_12847__$1 = (function (){var statearr_12850 = state_12847;
(statearr_12850[(7)] = inst_12827);

return statearr_12850;
})();
var statearr_12851_14572 = state_12847__$1;
(statearr_12851_14572[(2)] = null);

(statearr_12851_14572[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12848 === (4))){
var inst_12830 = (state_12847[(8)]);
var inst_12830__$1 = (state_12847[(2)]);
var inst_12831 = (inst_12830__$1 == null);
var state_12847__$1 = (function (){var statearr_12852 = state_12847;
(statearr_12852[(8)] = inst_12830__$1);

return statearr_12852;
})();
if(cljs.core.truth_(inst_12831)){
var statearr_12853_14574 = state_12847__$1;
(statearr_12853_14574[(1)] = (5));

} else {
var statearr_12854_14575 = state_12847__$1;
(statearr_12854_14575[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12848 === (6))){
var inst_12827 = (state_12847[(7)]);
var inst_12834 = (state_12847[(9)]);
var inst_12830 = (state_12847[(8)]);
var inst_12834__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_12827,inst_12830) : f.call(null, inst_12827,inst_12830));
var inst_12835 = cljs.core.reduced_QMARK_(inst_12834__$1);
var state_12847__$1 = (function (){var statearr_12855 = state_12847;
(statearr_12855[(9)] = inst_12834__$1);

return statearr_12855;
})();
if(inst_12835){
var statearr_12856_14576 = state_12847__$1;
(statearr_12856_14576[(1)] = (8));

} else {
var statearr_12857_14577 = state_12847__$1;
(statearr_12857_14577[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12848 === (3))){
var inst_12845 = (state_12847[(2)]);
var state_12847__$1 = state_12847;
return cljs.core.async.impl.ioc_helpers.return_chan(state_12847__$1,inst_12845);
} else {
if((state_val_12848 === (2))){
var state_12847__$1 = state_12847;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_12847__$1,(4),ch);
} else {
if((state_val_12848 === (9))){
var inst_12834 = (state_12847[(9)]);
var inst_12827 = inst_12834;
var state_12847__$1 = (function (){var statearr_12858 = state_12847;
(statearr_12858[(7)] = inst_12827);

return statearr_12858;
})();
var statearr_12859_14578 = state_12847__$1;
(statearr_12859_14578[(2)] = null);

(statearr_12859_14578[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12848 === (5))){
var inst_12827 = (state_12847[(7)]);
var state_12847__$1 = state_12847;
var statearr_12860_14579 = state_12847__$1;
(statearr_12860_14579[(2)] = inst_12827);

(statearr_12860_14579[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12848 === (10))){
var inst_12841 = (state_12847[(2)]);
var state_12847__$1 = state_12847;
var statearr_12861_14581 = state_12847__$1;
(statearr_12861_14581[(2)] = inst_12841);

(statearr_12861_14581[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12848 === (8))){
var inst_12834 = (state_12847[(9)]);
var inst_12837 = cljs.core.deref(inst_12834);
var state_12847__$1 = state_12847;
var statearr_12863_14582 = state_12847__$1;
(statearr_12863_14582[(2)] = inst_12837);

(statearr_12863_14582[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__12298__auto__ = null;
var cljs$core$async$reduce_$_state_machine__12298__auto____0 = (function (){
var statearr_12864 = [null,null,null,null,null,null,null,null,null,null];
(statearr_12864[(0)] = cljs$core$async$reduce_$_state_machine__12298__auto__);

(statearr_12864[(1)] = (1));

return statearr_12864;
});
var cljs$core$async$reduce_$_state_machine__12298__auto____1 = (function (state_12847){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_12847);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e12865){var ex__12301__auto__ = e12865;
var statearr_12866_14583 = state_12847;
(statearr_12866_14583[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_12847[(4)]))){
var statearr_12867_14584 = state_12847;
(statearr_12867_14584[(1)] = cljs.core.first((state_12847[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14585 = state_12847;
state_12847 = G__14585;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__12298__auto__ = function(state_12847){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__12298__auto____1.call(this,state_12847);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__12298__auto____0;
cljs$core$async$reduce_$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__12298__auto____1;
return cljs$core$async$reduce_$_state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_12868 = f__12404__auto__();
(statearr_12868[(6)] = c__12403__auto__);

return statearr_12868;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));

return c__12403__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null, f));
var c__12403__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_12874){
var state_val_12875 = (state_12874[(1)]);
if((state_val_12875 === (1))){
var inst_12869 = cljs.core.async.reduce(f__$1,init,ch);
var state_12874__$1 = state_12874;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_12874__$1,(2),inst_12869);
} else {
if((state_val_12875 === (2))){
var inst_12871 = (state_12874[(2)]);
var inst_12872 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_12871) : f__$1.call(null, inst_12871));
var state_12874__$1 = state_12874;
return cljs.core.async.impl.ioc_helpers.return_chan(state_12874__$1,inst_12872);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__12298__auto__ = null;
var cljs$core$async$transduce_$_state_machine__12298__auto____0 = (function (){
var statearr_12876 = [null,null,null,null,null,null,null];
(statearr_12876[(0)] = cljs$core$async$transduce_$_state_machine__12298__auto__);

(statearr_12876[(1)] = (1));

return statearr_12876;
});
var cljs$core$async$transduce_$_state_machine__12298__auto____1 = (function (state_12874){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_12874);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e12877){var ex__12301__auto__ = e12877;
var statearr_12882_14587 = state_12874;
(statearr_12882_14587[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_12874[(4)]))){
var statearr_12885_14588 = state_12874;
(statearr_12885_14588[(1)] = cljs.core.first((state_12874[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14589 = state_12874;
state_12874 = G__14589;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__12298__auto__ = function(state_12874){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__12298__auto____1.call(this,state_12874);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__12298__auto____0;
cljs$core$async$transduce_$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__12298__auto____1;
return cljs$core$async$transduce_$_state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_12903 = f__12404__auto__();
(statearr_12903[(6)] = c__12403__auto__);

return statearr_12903;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));

return c__12403__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__12905 = arguments.length;
switch (G__12905) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__12403__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_12933){
var state_val_12934 = (state_12933[(1)]);
if((state_val_12934 === (7))){
var inst_12913 = (state_12933[(2)]);
var state_12933__$1 = state_12933;
var statearr_12935_14591 = state_12933__$1;
(statearr_12935_14591[(2)] = inst_12913);

(statearr_12935_14591[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12934 === (1))){
var inst_12907 = cljs.core.seq(coll);
var inst_12908 = inst_12907;
var state_12933__$1 = (function (){var statearr_12940 = state_12933;
(statearr_12940[(7)] = inst_12908);

return statearr_12940;
})();
var statearr_12946_14592 = state_12933__$1;
(statearr_12946_14592[(2)] = null);

(statearr_12946_14592[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12934 === (4))){
var inst_12908 = (state_12933[(7)]);
var inst_12911 = cljs.core.first(inst_12908);
var state_12933__$1 = state_12933;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_12933__$1,(7),ch,inst_12911);
} else {
if((state_val_12934 === (13))){
var inst_12927 = (state_12933[(2)]);
var state_12933__$1 = state_12933;
var statearr_12959_14593 = state_12933__$1;
(statearr_12959_14593[(2)] = inst_12927);

(statearr_12959_14593[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12934 === (6))){
var inst_12916 = (state_12933[(2)]);
var state_12933__$1 = state_12933;
if(cljs.core.truth_(inst_12916)){
var statearr_12965_14594 = state_12933__$1;
(statearr_12965_14594[(1)] = (8));

} else {
var statearr_12971_14595 = state_12933__$1;
(statearr_12971_14595[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12934 === (3))){
var inst_12931 = (state_12933[(2)]);
var state_12933__$1 = state_12933;
return cljs.core.async.impl.ioc_helpers.return_chan(state_12933__$1,inst_12931);
} else {
if((state_val_12934 === (12))){
var state_12933__$1 = state_12933;
var statearr_12983_14596 = state_12933__$1;
(statearr_12983_14596[(2)] = null);

(statearr_12983_14596[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12934 === (2))){
var inst_12908 = (state_12933[(7)]);
var state_12933__$1 = state_12933;
if(cljs.core.truth_(inst_12908)){
var statearr_12984_14597 = state_12933__$1;
(statearr_12984_14597[(1)] = (4));

} else {
var statearr_12985_14598 = state_12933__$1;
(statearr_12985_14598[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12934 === (11))){
var inst_12924 = cljs.core.async.close_BANG_(ch);
var state_12933__$1 = state_12933;
var statearr_12995_14599 = state_12933__$1;
(statearr_12995_14599[(2)] = inst_12924);

(statearr_12995_14599[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12934 === (9))){
var state_12933__$1 = state_12933;
if(cljs.core.truth_(close_QMARK_)){
var statearr_13004_14600 = state_12933__$1;
(statearr_13004_14600[(1)] = (11));

} else {
var statearr_13005_14601 = state_12933__$1;
(statearr_13005_14601[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12934 === (5))){
var inst_12908 = (state_12933[(7)]);
var state_12933__$1 = state_12933;
var statearr_13010_14602 = state_12933__$1;
(statearr_13010_14602[(2)] = inst_12908);

(statearr_13010_14602[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12934 === (10))){
var inst_12929 = (state_12933[(2)]);
var state_12933__$1 = state_12933;
var statearr_13011_14603 = state_12933__$1;
(statearr_13011_14603[(2)] = inst_12929);

(statearr_13011_14603[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12934 === (8))){
var inst_12908 = (state_12933[(7)]);
var inst_12918 = cljs.core.next(inst_12908);
var inst_12908__$1 = inst_12918;
var state_12933__$1 = (function (){var statearr_13012 = state_12933;
(statearr_13012[(7)] = inst_12908__$1);

return statearr_13012;
})();
var statearr_13013_14604 = state_12933__$1;
(statearr_13013_14604[(2)] = null);

(statearr_13013_14604[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12298__auto__ = null;
var cljs$core$async$state_machine__12298__auto____0 = (function (){
var statearr_13014 = [null,null,null,null,null,null,null,null];
(statearr_13014[(0)] = cljs$core$async$state_machine__12298__auto__);

(statearr_13014[(1)] = (1));

return statearr_13014;
});
var cljs$core$async$state_machine__12298__auto____1 = (function (state_12933){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_12933);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e13015){var ex__12301__auto__ = e13015;
var statearr_13016_14605 = state_12933;
(statearr_13016_14605[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_12933[(4)]))){
var statearr_13018_14606 = state_12933;
(statearr_13018_14606[(1)] = cljs.core.first((state_12933[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14607 = state_12933;
state_12933 = G__14607;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$state_machine__12298__auto__ = function(state_12933){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12298__auto____1.call(this,state_12933);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12298__auto____0;
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12298__auto____1;
return cljs$core$async$state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_13019 = f__12404__auto__();
(statearr_13019[(6)] = c__12403__auto__);

return statearr_13019;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));

return c__12403__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__13029 = arguments.length;
switch (G__13029) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_14609 = (function (_){
var x__5350__auto__ = (((_ == null))?null:_);
var m__5351__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5351__auto__.call(null, _));
} else {
var m__5349__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5349__auto__.call(null, _));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_14609(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_14611 = (function (m,ch,close_QMARK_){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5351__auto__.call(null, m,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5349__auto__.call(null, m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_14611(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_14612 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_14612(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_14613 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null, m));
} else {
var m__5349__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null, m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_14613(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13035 = (function (ch,cs,meta13036){
this.ch = ch;
this.cs = cs;
this.meta13036 = meta13036;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13035.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13037,meta13036__$1){
var self__ = this;
var _13037__$1 = this;
return (new cljs.core.async.t_cljs$core$async13035(self__.ch,self__.cs,meta13036__$1));
}));

(cljs.core.async.t_cljs$core$async13035.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13037){
var self__ = this;
var _13037__$1 = this;
return self__.meta13036;
}));

(cljs.core.async.t_cljs$core$async13035.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13035.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async13035.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13035.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async13035.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async13035.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async13035.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta13036","meta13036",1244973216,null)], null);
}));

(cljs.core.async.t_cljs$core$async13035.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13035.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13035");

(cljs.core.async.t_cljs$core$async13035.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async13035");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13035.
 */
cljs.core.async.__GT_t_cljs$core$async13035 = (function cljs$core$async$__GT_t_cljs$core$async13035(ch,cs,meta13036){
return (new cljs.core.async.t_cljs$core$async13035(ch,cs,meta13036));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async13035(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__12403__auto___14617 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_13170){
var state_val_13171 = (state_13170[(1)]);
if((state_val_13171 === (7))){
var inst_13166 = (state_13170[(2)]);
var state_13170__$1 = state_13170;
var statearr_13172_14618 = state_13170__$1;
(statearr_13172_14618[(2)] = inst_13166);

(statearr_13172_14618[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (20))){
var inst_13071 = (state_13170[(7)]);
var inst_13083 = cljs.core.first(inst_13071);
var inst_13084 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13083,(0),null);
var inst_13085 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13083,(1),null);
var state_13170__$1 = (function (){var statearr_13173 = state_13170;
(statearr_13173[(8)] = inst_13084);

return statearr_13173;
})();
if(cljs.core.truth_(inst_13085)){
var statearr_13174_14619 = state_13170__$1;
(statearr_13174_14619[(1)] = (22));

} else {
var statearr_13175_14620 = state_13170__$1;
(statearr_13175_14620[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (27))){
var inst_13113 = (state_13170[(9)]);
var inst_13120 = (state_13170[(10)]);
var inst_13115 = (state_13170[(11)]);
var inst_13040 = (state_13170[(12)]);
var inst_13120__$1 = cljs.core._nth(inst_13113,inst_13115);
var inst_13121 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_13120__$1,inst_13040,done);
var state_13170__$1 = (function (){var statearr_13176 = state_13170;
(statearr_13176[(10)] = inst_13120__$1);

return statearr_13176;
})();
if(cljs.core.truth_(inst_13121)){
var statearr_13177_14621 = state_13170__$1;
(statearr_13177_14621[(1)] = (30));

} else {
var statearr_13178_14622 = state_13170__$1;
(statearr_13178_14622[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (1))){
var state_13170__$1 = state_13170;
var statearr_13179_14623 = state_13170__$1;
(statearr_13179_14623[(2)] = null);

(statearr_13179_14623[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (24))){
var inst_13071 = (state_13170[(7)]);
var inst_13090 = (state_13170[(2)]);
var inst_13091 = cljs.core.next(inst_13071);
var inst_13049 = inst_13091;
var inst_13050 = null;
var inst_13051 = (0);
var inst_13052 = (0);
var state_13170__$1 = (function (){var statearr_13180 = state_13170;
(statearr_13180[(13)] = inst_13052);

(statearr_13180[(14)] = inst_13051);

(statearr_13180[(15)] = inst_13050);

(statearr_13180[(16)] = inst_13049);

(statearr_13180[(17)] = inst_13090);

return statearr_13180;
})();
var statearr_13181_14625 = state_13170__$1;
(statearr_13181_14625[(2)] = null);

(statearr_13181_14625[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (39))){
var state_13170__$1 = state_13170;
var statearr_13185_14626 = state_13170__$1;
(statearr_13185_14626[(2)] = null);

(statearr_13185_14626[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (4))){
var inst_13040 = (state_13170[(12)]);
var inst_13040__$1 = (state_13170[(2)]);
var inst_13041 = (inst_13040__$1 == null);
var state_13170__$1 = (function (){var statearr_13186 = state_13170;
(statearr_13186[(12)] = inst_13040__$1);

return statearr_13186;
})();
if(cljs.core.truth_(inst_13041)){
var statearr_13187_14629 = state_13170__$1;
(statearr_13187_14629[(1)] = (5));

} else {
var statearr_13188_14630 = state_13170__$1;
(statearr_13188_14630[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (15))){
var inst_13052 = (state_13170[(13)]);
var inst_13051 = (state_13170[(14)]);
var inst_13050 = (state_13170[(15)]);
var inst_13049 = (state_13170[(16)]);
var inst_13067 = (state_13170[(2)]);
var inst_13068 = (inst_13052 + (1));
var tmp13182 = inst_13051;
var tmp13183 = inst_13050;
var tmp13184 = inst_13049;
var inst_13049__$1 = tmp13184;
var inst_13050__$1 = tmp13183;
var inst_13051__$1 = tmp13182;
var inst_13052__$1 = inst_13068;
var state_13170__$1 = (function (){var statearr_13189 = state_13170;
(statearr_13189[(13)] = inst_13052__$1);

(statearr_13189[(14)] = inst_13051__$1);

(statearr_13189[(15)] = inst_13050__$1);

(statearr_13189[(16)] = inst_13049__$1);

(statearr_13189[(18)] = inst_13067);

return statearr_13189;
})();
var statearr_13190_14633 = state_13170__$1;
(statearr_13190_14633[(2)] = null);

(statearr_13190_14633[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (21))){
var inst_13094 = (state_13170[(2)]);
var state_13170__$1 = state_13170;
var statearr_13194_14635 = state_13170__$1;
(statearr_13194_14635[(2)] = inst_13094);

(statearr_13194_14635[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (31))){
var inst_13120 = (state_13170[(10)]);
var inst_13124 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_13120);
var state_13170__$1 = state_13170;
var statearr_13195_14636 = state_13170__$1;
(statearr_13195_14636[(2)] = inst_13124);

(statearr_13195_14636[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (32))){
var inst_13113 = (state_13170[(9)]);
var inst_13115 = (state_13170[(11)]);
var inst_13112 = (state_13170[(19)]);
var inst_13114 = (state_13170[(20)]);
var inst_13126 = (state_13170[(2)]);
var inst_13127 = (inst_13115 + (1));
var tmp13191 = inst_13113;
var tmp13192 = inst_13112;
var tmp13193 = inst_13114;
var inst_13112__$1 = tmp13192;
var inst_13113__$1 = tmp13191;
var inst_13114__$1 = tmp13193;
var inst_13115__$1 = inst_13127;
var state_13170__$1 = (function (){var statearr_13196 = state_13170;
(statearr_13196[(9)] = inst_13113__$1);

(statearr_13196[(21)] = inst_13126);

(statearr_13196[(11)] = inst_13115__$1);

(statearr_13196[(19)] = inst_13112__$1);

(statearr_13196[(20)] = inst_13114__$1);

return statearr_13196;
})();
var statearr_13197_14637 = state_13170__$1;
(statearr_13197_14637[(2)] = null);

(statearr_13197_14637[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (40))){
var inst_13139 = (state_13170[(22)]);
var inst_13143 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_13139);
var state_13170__$1 = state_13170;
var statearr_13198_14638 = state_13170__$1;
(statearr_13198_14638[(2)] = inst_13143);

(statearr_13198_14638[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (33))){
var inst_13130 = (state_13170[(23)]);
var inst_13132 = cljs.core.chunked_seq_QMARK_(inst_13130);
var state_13170__$1 = state_13170;
if(inst_13132){
var statearr_13199_14639 = state_13170__$1;
(statearr_13199_14639[(1)] = (36));

} else {
var statearr_13200_14640 = state_13170__$1;
(statearr_13200_14640[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (13))){
var inst_13061 = (state_13170[(24)]);
var inst_13064 = cljs.core.async.close_BANG_(inst_13061);
var state_13170__$1 = state_13170;
var statearr_13201_14641 = state_13170__$1;
(statearr_13201_14641[(2)] = inst_13064);

(statearr_13201_14641[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (22))){
var inst_13084 = (state_13170[(8)]);
var inst_13087 = cljs.core.async.close_BANG_(inst_13084);
var state_13170__$1 = state_13170;
var statearr_13202_14642 = state_13170__$1;
(statearr_13202_14642[(2)] = inst_13087);

(statearr_13202_14642[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (36))){
var inst_13130 = (state_13170[(23)]);
var inst_13134 = cljs.core.chunk_first(inst_13130);
var inst_13135 = cljs.core.chunk_rest(inst_13130);
var inst_13136 = cljs.core.count(inst_13134);
var inst_13112 = inst_13135;
var inst_13113 = inst_13134;
var inst_13114 = inst_13136;
var inst_13115 = (0);
var state_13170__$1 = (function (){var statearr_13203 = state_13170;
(statearr_13203[(9)] = inst_13113);

(statearr_13203[(11)] = inst_13115);

(statearr_13203[(19)] = inst_13112);

(statearr_13203[(20)] = inst_13114);

return statearr_13203;
})();
var statearr_13204_14643 = state_13170__$1;
(statearr_13204_14643[(2)] = null);

(statearr_13204_14643[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (41))){
var inst_13130 = (state_13170[(23)]);
var inst_13145 = (state_13170[(2)]);
var inst_13146 = cljs.core.next(inst_13130);
var inst_13112 = inst_13146;
var inst_13113 = null;
var inst_13114 = (0);
var inst_13115 = (0);
var state_13170__$1 = (function (){var statearr_13205 = state_13170;
(statearr_13205[(9)] = inst_13113);

(statearr_13205[(11)] = inst_13115);

(statearr_13205[(19)] = inst_13112);

(statearr_13205[(25)] = inst_13145);

(statearr_13205[(20)] = inst_13114);

return statearr_13205;
})();
var statearr_13206_14644 = state_13170__$1;
(statearr_13206_14644[(2)] = null);

(statearr_13206_14644[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (43))){
var state_13170__$1 = state_13170;
var statearr_13207_14645 = state_13170__$1;
(statearr_13207_14645[(2)] = null);

(statearr_13207_14645[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (29))){
var inst_13154 = (state_13170[(2)]);
var state_13170__$1 = state_13170;
var statearr_13208_14646 = state_13170__$1;
(statearr_13208_14646[(2)] = inst_13154);

(statearr_13208_14646[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (44))){
var inst_13163 = (state_13170[(2)]);
var state_13170__$1 = (function (){var statearr_13209 = state_13170;
(statearr_13209[(26)] = inst_13163);

return statearr_13209;
})();
var statearr_13210_14647 = state_13170__$1;
(statearr_13210_14647[(2)] = null);

(statearr_13210_14647[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (6))){
var inst_13104 = (state_13170[(27)]);
var inst_13103 = cljs.core.deref(cs);
var inst_13104__$1 = cljs.core.keys(inst_13103);
var inst_13105 = cljs.core.count(inst_13104__$1);
var inst_13106 = cljs.core.reset_BANG_(dctr,inst_13105);
var inst_13111 = cljs.core.seq(inst_13104__$1);
var inst_13112 = inst_13111;
var inst_13113 = null;
var inst_13114 = (0);
var inst_13115 = (0);
var state_13170__$1 = (function (){var statearr_13211 = state_13170;
(statearr_13211[(9)] = inst_13113);

(statearr_13211[(11)] = inst_13115);

(statearr_13211[(28)] = inst_13106);

(statearr_13211[(19)] = inst_13112);

(statearr_13211[(27)] = inst_13104__$1);

(statearr_13211[(20)] = inst_13114);

return statearr_13211;
})();
var statearr_13212_14648 = state_13170__$1;
(statearr_13212_14648[(2)] = null);

(statearr_13212_14648[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (28))){
var inst_13112 = (state_13170[(19)]);
var inst_13130 = (state_13170[(23)]);
var inst_13130__$1 = cljs.core.seq(inst_13112);
var state_13170__$1 = (function (){var statearr_13213 = state_13170;
(statearr_13213[(23)] = inst_13130__$1);

return statearr_13213;
})();
if(inst_13130__$1){
var statearr_13214_14649 = state_13170__$1;
(statearr_13214_14649[(1)] = (33));

} else {
var statearr_13215_14650 = state_13170__$1;
(statearr_13215_14650[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (25))){
var inst_13115 = (state_13170[(11)]);
var inst_13114 = (state_13170[(20)]);
var inst_13117 = (inst_13115 < inst_13114);
var inst_13118 = inst_13117;
var state_13170__$1 = state_13170;
if(cljs.core.truth_(inst_13118)){
var statearr_13216_14651 = state_13170__$1;
(statearr_13216_14651[(1)] = (27));

} else {
var statearr_13217_14652 = state_13170__$1;
(statearr_13217_14652[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (34))){
var state_13170__$1 = state_13170;
var statearr_13218_14653 = state_13170__$1;
(statearr_13218_14653[(2)] = null);

(statearr_13218_14653[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (17))){
var state_13170__$1 = state_13170;
var statearr_13219_14654 = state_13170__$1;
(statearr_13219_14654[(2)] = null);

(statearr_13219_14654[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (3))){
var inst_13168 = (state_13170[(2)]);
var state_13170__$1 = state_13170;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13170__$1,inst_13168);
} else {
if((state_val_13171 === (12))){
var inst_13099 = (state_13170[(2)]);
var state_13170__$1 = state_13170;
var statearr_13220_14655 = state_13170__$1;
(statearr_13220_14655[(2)] = inst_13099);

(statearr_13220_14655[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (2))){
var state_13170__$1 = state_13170;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13170__$1,(4),ch);
} else {
if((state_val_13171 === (23))){
var state_13170__$1 = state_13170;
var statearr_13221_14656 = state_13170__$1;
(statearr_13221_14656[(2)] = null);

(statearr_13221_14656[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (35))){
var inst_13152 = (state_13170[(2)]);
var state_13170__$1 = state_13170;
var statearr_13222_14657 = state_13170__$1;
(statearr_13222_14657[(2)] = inst_13152);

(statearr_13222_14657[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (19))){
var inst_13071 = (state_13170[(7)]);
var inst_13075 = cljs.core.chunk_first(inst_13071);
var inst_13076 = cljs.core.chunk_rest(inst_13071);
var inst_13077 = cljs.core.count(inst_13075);
var inst_13049 = inst_13076;
var inst_13050 = inst_13075;
var inst_13051 = inst_13077;
var inst_13052 = (0);
var state_13170__$1 = (function (){var statearr_13223 = state_13170;
(statearr_13223[(13)] = inst_13052);

(statearr_13223[(14)] = inst_13051);

(statearr_13223[(15)] = inst_13050);

(statearr_13223[(16)] = inst_13049);

return statearr_13223;
})();
var statearr_13224_14659 = state_13170__$1;
(statearr_13224_14659[(2)] = null);

(statearr_13224_14659[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (11))){
var inst_13049 = (state_13170[(16)]);
var inst_13071 = (state_13170[(7)]);
var inst_13071__$1 = cljs.core.seq(inst_13049);
var state_13170__$1 = (function (){var statearr_13225 = state_13170;
(statearr_13225[(7)] = inst_13071__$1);

return statearr_13225;
})();
if(inst_13071__$1){
var statearr_13226_14660 = state_13170__$1;
(statearr_13226_14660[(1)] = (16));

} else {
var statearr_13227_14661 = state_13170__$1;
(statearr_13227_14661[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (9))){
var inst_13101 = (state_13170[(2)]);
var state_13170__$1 = state_13170;
var statearr_13228_14662 = state_13170__$1;
(statearr_13228_14662[(2)] = inst_13101);

(statearr_13228_14662[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (5))){
var inst_13047 = cljs.core.deref(cs);
var inst_13048 = cljs.core.seq(inst_13047);
var inst_13049 = inst_13048;
var inst_13050 = null;
var inst_13051 = (0);
var inst_13052 = (0);
var state_13170__$1 = (function (){var statearr_13229 = state_13170;
(statearr_13229[(13)] = inst_13052);

(statearr_13229[(14)] = inst_13051);

(statearr_13229[(15)] = inst_13050);

(statearr_13229[(16)] = inst_13049);

return statearr_13229;
})();
var statearr_13230_14663 = state_13170__$1;
(statearr_13230_14663[(2)] = null);

(statearr_13230_14663[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (14))){
var state_13170__$1 = state_13170;
var statearr_13231_14664 = state_13170__$1;
(statearr_13231_14664[(2)] = null);

(statearr_13231_14664[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (45))){
var inst_13160 = (state_13170[(2)]);
var state_13170__$1 = state_13170;
var statearr_13232_14665 = state_13170__$1;
(statearr_13232_14665[(2)] = inst_13160);

(statearr_13232_14665[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (26))){
var inst_13104 = (state_13170[(27)]);
var inst_13156 = (state_13170[(2)]);
var inst_13157 = cljs.core.seq(inst_13104);
var state_13170__$1 = (function (){var statearr_13233 = state_13170;
(statearr_13233[(29)] = inst_13156);

return statearr_13233;
})();
if(inst_13157){
var statearr_13234_14666 = state_13170__$1;
(statearr_13234_14666[(1)] = (42));

} else {
var statearr_13235_14667 = state_13170__$1;
(statearr_13235_14667[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (16))){
var inst_13071 = (state_13170[(7)]);
var inst_13073 = cljs.core.chunked_seq_QMARK_(inst_13071);
var state_13170__$1 = state_13170;
if(inst_13073){
var statearr_13236_14668 = state_13170__$1;
(statearr_13236_14668[(1)] = (19));

} else {
var statearr_13237_14669 = state_13170__$1;
(statearr_13237_14669[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (38))){
var inst_13149 = (state_13170[(2)]);
var state_13170__$1 = state_13170;
var statearr_13238_14670 = state_13170__$1;
(statearr_13238_14670[(2)] = inst_13149);

(statearr_13238_14670[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (30))){
var state_13170__$1 = state_13170;
var statearr_13239_14671 = state_13170__$1;
(statearr_13239_14671[(2)] = null);

(statearr_13239_14671[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (10))){
var inst_13052 = (state_13170[(13)]);
var inst_13050 = (state_13170[(15)]);
var inst_13060 = cljs.core._nth(inst_13050,inst_13052);
var inst_13061 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13060,(0),null);
var inst_13062 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13060,(1),null);
var state_13170__$1 = (function (){var statearr_13240 = state_13170;
(statearr_13240[(24)] = inst_13061);

return statearr_13240;
})();
if(cljs.core.truth_(inst_13062)){
var statearr_13241_14672 = state_13170__$1;
(statearr_13241_14672[(1)] = (13));

} else {
var statearr_13242_14673 = state_13170__$1;
(statearr_13242_14673[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (18))){
var inst_13097 = (state_13170[(2)]);
var state_13170__$1 = state_13170;
var statearr_13243_14674 = state_13170__$1;
(statearr_13243_14674[(2)] = inst_13097);

(statearr_13243_14674[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (42))){
var state_13170__$1 = state_13170;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13170__$1,(45),dchan);
} else {
if((state_val_13171 === (37))){
var inst_13139 = (state_13170[(22)]);
var inst_13130 = (state_13170[(23)]);
var inst_13040 = (state_13170[(12)]);
var inst_13139__$1 = cljs.core.first(inst_13130);
var inst_13140 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_13139__$1,inst_13040,done);
var state_13170__$1 = (function (){var statearr_13244 = state_13170;
(statearr_13244[(22)] = inst_13139__$1);

return statearr_13244;
})();
if(cljs.core.truth_(inst_13140)){
var statearr_13245_14675 = state_13170__$1;
(statearr_13245_14675[(1)] = (39));

} else {
var statearr_13246_14676 = state_13170__$1;
(statearr_13246_14676[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13171 === (8))){
var inst_13052 = (state_13170[(13)]);
var inst_13051 = (state_13170[(14)]);
var inst_13054 = (inst_13052 < inst_13051);
var inst_13055 = inst_13054;
var state_13170__$1 = state_13170;
if(cljs.core.truth_(inst_13055)){
var statearr_13247_14677 = state_13170__$1;
(statearr_13247_14677[(1)] = (10));

} else {
var statearr_13248_14678 = state_13170__$1;
(statearr_13248_14678[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__12298__auto__ = null;
var cljs$core$async$mult_$_state_machine__12298__auto____0 = (function (){
var statearr_13249 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13249[(0)] = cljs$core$async$mult_$_state_machine__12298__auto__);

(statearr_13249[(1)] = (1));

return statearr_13249;
});
var cljs$core$async$mult_$_state_machine__12298__auto____1 = (function (state_13170){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_13170);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e13250){var ex__12301__auto__ = e13250;
var statearr_13251_14679 = state_13170;
(statearr_13251_14679[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_13170[(4)]))){
var statearr_13252_14680 = state_13170;
(statearr_13252_14680[(1)] = cljs.core.first((state_13170[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14681 = state_13170;
state_13170 = G__14681;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__12298__auto__ = function(state_13170){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__12298__auto____1.call(this,state_13170);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__12298__auto____0;
cljs$core$async$mult_$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__12298__auto____1;
return cljs$core$async$mult_$_state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_13253 = f__12404__auto__();
(statearr_13253[(6)] = c__12403__auto___14617);

return statearr_13253;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__13257 = arguments.length;
switch (G__13257) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_14687 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_14687(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_14688 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_14688(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_14689 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null, m));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null, m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_14689(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_14694 = (function (m,state_map){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5351__auto__.call(null, m,state_map));
} else {
var m__5349__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5349__auto__.call(null, m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_14694(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_14695 = (function (m,mode){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5351__auto__.call(null, m,mode));
} else {
var m__5349__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5349__auto__.call(null, m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_14695(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___14696 = arguments.length;
var i__5727__auto___14697 = (0);
while(true){
if((i__5727__auto___14697 < len__5726__auto___14696)){
args__5732__auto__.push((arguments[i__5727__auto___14697]));

var G__14698 = (i__5727__auto___14697 + (1));
i__5727__auto___14697 = G__14698;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__13268){
var map__13269 = p__13268;
var map__13269__$1 = cljs.core.__destructure_map(map__13269);
var opts = map__13269__$1;
var statearr_13270_14699 = state;
(statearr_13270_14699[(1)] = cont_block);


var temp__5804__auto__ = cljs.core.async.do_alts((function (val){
var statearr_13271_14700 = state;
(statearr_13271_14700[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5804__auto__)){
var cb = temp__5804__auto__;
var statearr_13272_14702 = state;
(statearr_13272_14702[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq13264){
var G__13265 = cljs.core.first(seq13264);
var seq13264__$1 = cljs.core.next(seq13264);
var G__13266 = cljs.core.first(seq13264__$1);
var seq13264__$2 = cljs.core.next(seq13264__$1);
var G__13267 = cljs.core.first(seq13264__$2);
var seq13264__$3 = cljs.core.next(seq13264__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__13265,G__13266,G__13267,seq13264__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13273 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta13274){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta13274 = meta13274;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13273.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13275,meta13274__$1){
var self__ = this;
var _13275__$1 = this;
return (new cljs.core.async.t_cljs$core$async13273(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta13274__$1));
}));

(cljs.core.async.t_cljs$core$async13273.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13275){
var self__ = this;
var _13275__$1 = this;
return self__.meta13274;
}));

(cljs.core.async.t_cljs$core$async13273.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13273.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async13273.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13273.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async13273.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async13273.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async13273.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async13273.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null, mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async13273.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta13274","meta13274",254813307,null)], null);
}));

(cljs.core.async.t_cljs$core$async13273.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13273.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13273");

(cljs.core.async.t_cljs$core$async13273.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async13273");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13273.
 */
cljs.core.async.__GT_t_cljs$core$async13273 = (function cljs$core$async$__GT_t_cljs$core$async13273(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta13274){
return (new cljs.core.async.t_cljs$core$async13273(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta13274));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null, v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && ((!(cljs.core.empty_QMARK_(solos))))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async13273(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__12403__auto___14713 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_13347){
var state_val_13348 = (state_13347[(1)]);
if((state_val_13348 === (7))){
var inst_13305 = (state_13347[(2)]);
var state_13347__$1 = state_13347;
if(cljs.core.truth_(inst_13305)){
var statearr_13349_14714 = state_13347__$1;
(statearr_13349_14714[(1)] = (8));

} else {
var statearr_13350_14715 = state_13347__$1;
(statearr_13350_14715[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (20))){
var inst_13296 = (state_13347[(7)]);
var state_13347__$1 = state_13347;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13347__$1,(23),out,inst_13296);
} else {
if((state_val_13348 === (1))){
var inst_13279 = calc_state();
var inst_13280 = cljs.core.__destructure_map(inst_13279);
var inst_13281 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_13280,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_13282 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_13280,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_13283 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_13280,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_13284 = inst_13279;
var state_13347__$1 = (function (){var statearr_13353 = state_13347;
(statearr_13353[(8)] = inst_13282);

(statearr_13353[(9)] = inst_13281);

(statearr_13353[(10)] = inst_13284);

(statearr_13353[(11)] = inst_13283);

return statearr_13353;
})();
var statearr_13354_14716 = state_13347__$1;
(statearr_13354_14716[(2)] = null);

(statearr_13354_14716[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (24))){
var inst_13287 = (state_13347[(12)]);
var inst_13284 = inst_13287;
var state_13347__$1 = (function (){var statearr_13356 = state_13347;
(statearr_13356[(10)] = inst_13284);

return statearr_13356;
})();
var statearr_13357_14717 = state_13347__$1;
(statearr_13357_14717[(2)] = null);

(statearr_13357_14717[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (4))){
var inst_13300 = (state_13347[(13)]);
var inst_13296 = (state_13347[(7)]);
var inst_13295 = (state_13347[(2)]);
var inst_13296__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13295,(0),null);
var inst_13297 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13295,(1),null);
var inst_13300__$1 = (inst_13296__$1 == null);
var state_13347__$1 = (function (){var statearr_13358 = state_13347;
(statearr_13358[(13)] = inst_13300__$1);

(statearr_13358[(7)] = inst_13296__$1);

(statearr_13358[(14)] = inst_13297);

return statearr_13358;
})();
if(cljs.core.truth_(inst_13300__$1)){
var statearr_13359_14725 = state_13347__$1;
(statearr_13359_14725[(1)] = (5));

} else {
var statearr_13360_14726 = state_13347__$1;
(statearr_13360_14726[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (15))){
var inst_13319 = (state_13347[(15)]);
var inst_13288 = (state_13347[(16)]);
var inst_13319__$1 = cljs.core.empty_QMARK_(inst_13288);
var state_13347__$1 = (function (){var statearr_13361 = state_13347;
(statearr_13361[(15)] = inst_13319__$1);

return statearr_13361;
})();
if(inst_13319__$1){
var statearr_13362_14727 = state_13347__$1;
(statearr_13362_14727[(1)] = (17));

} else {
var statearr_13363_14728 = state_13347__$1;
(statearr_13363_14728[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (21))){
var inst_13287 = (state_13347[(12)]);
var inst_13284 = inst_13287;
var state_13347__$1 = (function (){var statearr_13364 = state_13347;
(statearr_13364[(10)] = inst_13284);

return statearr_13364;
})();
var statearr_13365_14729 = state_13347__$1;
(statearr_13365_14729[(2)] = null);

(statearr_13365_14729[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (13))){
var inst_13312 = (state_13347[(2)]);
var inst_13313 = calc_state();
var inst_13284 = inst_13313;
var state_13347__$1 = (function (){var statearr_13366 = state_13347;
(statearr_13366[(17)] = inst_13312);

(statearr_13366[(10)] = inst_13284);

return statearr_13366;
})();
var statearr_13367_14730 = state_13347__$1;
(statearr_13367_14730[(2)] = null);

(statearr_13367_14730[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (22))){
var inst_13339 = (state_13347[(2)]);
var state_13347__$1 = state_13347;
var statearr_13368_14731 = state_13347__$1;
(statearr_13368_14731[(2)] = inst_13339);

(statearr_13368_14731[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (6))){
var inst_13297 = (state_13347[(14)]);
var inst_13303 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_13297,change);
var state_13347__$1 = state_13347;
var statearr_13369_14732 = state_13347__$1;
(statearr_13369_14732[(2)] = inst_13303);

(statearr_13369_14732[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (25))){
var state_13347__$1 = state_13347;
var statearr_13370_14736 = state_13347__$1;
(statearr_13370_14736[(2)] = null);

(statearr_13370_14736[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (17))){
var inst_13289 = (state_13347[(18)]);
var inst_13297 = (state_13347[(14)]);
var inst_13321 = (inst_13289.cljs$core$IFn$_invoke$arity$1 ? inst_13289.cljs$core$IFn$_invoke$arity$1(inst_13297) : inst_13289.call(null, inst_13297));
var inst_13322 = cljs.core.not(inst_13321);
var state_13347__$1 = state_13347;
var statearr_13371_14737 = state_13347__$1;
(statearr_13371_14737[(2)] = inst_13322);

(statearr_13371_14737[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (3))){
var inst_13343 = (state_13347[(2)]);
var state_13347__$1 = state_13347;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13347__$1,inst_13343);
} else {
if((state_val_13348 === (12))){
var state_13347__$1 = state_13347;
var statearr_13372_14738 = state_13347__$1;
(statearr_13372_14738[(2)] = null);

(statearr_13372_14738[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (2))){
var inst_13284 = (state_13347[(10)]);
var inst_13287 = (state_13347[(12)]);
var inst_13287__$1 = cljs.core.__destructure_map(inst_13284);
var inst_13288 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_13287__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_13289 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_13287__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_13290 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_13287__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_13347__$1 = (function (){var statearr_13375 = state_13347;
(statearr_13375[(18)] = inst_13289);

(statearr_13375[(12)] = inst_13287__$1);

(statearr_13375[(16)] = inst_13288);

return statearr_13375;
})();
return cljs.core.async.ioc_alts_BANG_(state_13347__$1,(4),inst_13290);
} else {
if((state_val_13348 === (23))){
var inst_13330 = (state_13347[(2)]);
var state_13347__$1 = state_13347;
if(cljs.core.truth_(inst_13330)){
var statearr_13378_14739 = state_13347__$1;
(statearr_13378_14739[(1)] = (24));

} else {
var statearr_13379_14740 = state_13347__$1;
(statearr_13379_14740[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (19))){
var inst_13325 = (state_13347[(2)]);
var state_13347__$1 = state_13347;
var statearr_13380_14741 = state_13347__$1;
(statearr_13380_14741[(2)] = inst_13325);

(statearr_13380_14741[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (11))){
var inst_13297 = (state_13347[(14)]);
var inst_13309 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_13297);
var state_13347__$1 = state_13347;
var statearr_13384_14742 = state_13347__$1;
(statearr_13384_14742[(2)] = inst_13309);

(statearr_13384_14742[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (9))){
var inst_13288 = (state_13347[(16)]);
var inst_13297 = (state_13347[(14)]);
var inst_13316 = (state_13347[(19)]);
var inst_13316__$1 = (inst_13288.cljs$core$IFn$_invoke$arity$1 ? inst_13288.cljs$core$IFn$_invoke$arity$1(inst_13297) : inst_13288.call(null, inst_13297));
var state_13347__$1 = (function (){var statearr_13385 = state_13347;
(statearr_13385[(19)] = inst_13316__$1);

return statearr_13385;
})();
if(cljs.core.truth_(inst_13316__$1)){
var statearr_13386_14743 = state_13347__$1;
(statearr_13386_14743[(1)] = (14));

} else {
var statearr_13388_14744 = state_13347__$1;
(statearr_13388_14744[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (5))){
var inst_13300 = (state_13347[(13)]);
var state_13347__$1 = state_13347;
var statearr_13390_14745 = state_13347__$1;
(statearr_13390_14745[(2)] = inst_13300);

(statearr_13390_14745[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (14))){
var inst_13316 = (state_13347[(19)]);
var state_13347__$1 = state_13347;
var statearr_13399_14746 = state_13347__$1;
(statearr_13399_14746[(2)] = inst_13316);

(statearr_13399_14746[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (26))){
var inst_13335 = (state_13347[(2)]);
var state_13347__$1 = state_13347;
var statearr_13400_14747 = state_13347__$1;
(statearr_13400_14747[(2)] = inst_13335);

(statearr_13400_14747[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (16))){
var inst_13327 = (state_13347[(2)]);
var state_13347__$1 = state_13347;
if(cljs.core.truth_(inst_13327)){
var statearr_13401_14748 = state_13347__$1;
(statearr_13401_14748[(1)] = (20));

} else {
var statearr_13402_14749 = state_13347__$1;
(statearr_13402_14749[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (10))){
var inst_13341 = (state_13347[(2)]);
var state_13347__$1 = state_13347;
var statearr_13403_14750 = state_13347__$1;
(statearr_13403_14750[(2)] = inst_13341);

(statearr_13403_14750[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (18))){
var inst_13319 = (state_13347[(15)]);
var state_13347__$1 = state_13347;
var statearr_13404_14751 = state_13347__$1;
(statearr_13404_14751[(2)] = inst_13319);

(statearr_13404_14751[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13348 === (8))){
var inst_13296 = (state_13347[(7)]);
var inst_13307 = (inst_13296 == null);
var state_13347__$1 = state_13347;
if(cljs.core.truth_(inst_13307)){
var statearr_13405_14752 = state_13347__$1;
(statearr_13405_14752[(1)] = (11));

} else {
var statearr_13408_14753 = state_13347__$1;
(statearr_13408_14753[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__12298__auto__ = null;
var cljs$core$async$mix_$_state_machine__12298__auto____0 = (function (){
var statearr_13412 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13412[(0)] = cljs$core$async$mix_$_state_machine__12298__auto__);

(statearr_13412[(1)] = (1));

return statearr_13412;
});
var cljs$core$async$mix_$_state_machine__12298__auto____1 = (function (state_13347){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_13347);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e13415){var ex__12301__auto__ = e13415;
var statearr_13416_14757 = state_13347;
(statearr_13416_14757[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_13347[(4)]))){
var statearr_13417_14758 = state_13347;
(statearr_13417_14758[(1)] = cljs.core.first((state_13347[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14759 = state_13347;
state_13347 = G__14759;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__12298__auto__ = function(state_13347){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__12298__auto____1.call(this,state_13347);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__12298__auto____0;
cljs$core$async$mix_$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__12298__auto____1;
return cljs$core$async$mix_$_state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_13420 = f__12404__auto__();
(statearr_13420[(6)] = c__12403__auto___14713);

return statearr_13420;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_14766 = (function (p,v,ch,close_QMARK_){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5351__auto__.call(null, p,v,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5349__auto__.call(null, p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_14766(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_14767 = (function (p,v,ch){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5351__auto__.call(null, p,v,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5349__auto__.call(null, p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_14767(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_14768 = (function() {
var G__14769 = null;
var G__14769__1 = (function (p){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5351__auto__.call(null, p));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5349__auto__.call(null, p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__14769__2 = (function (p,v){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5351__auto__.call(null, p,v));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5349__auto__.call(null, p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__14769 = function(p,v){
switch(arguments.length){
case 1:
return G__14769__1.call(this,p);
case 2:
return G__14769__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__14769.cljs$core$IFn$_invoke$arity$1 = G__14769__1;
G__14769.cljs$core$IFn$_invoke$arity$2 = G__14769__2;
return G__14769;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__13446 = arguments.length;
switch (G__13446) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_14768(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_14768(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13453 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta13454){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta13454 = meta13454;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13453.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13455,meta13454__$1){
var self__ = this;
var _13455__$1 = this;
return (new cljs.core.async.t_cljs$core$async13453(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta13454__$1));
}));

(cljs.core.async.t_cljs$core$async13453.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13455){
var self__ = this;
var _13455__$1 = this;
return self__.meta13454;
}));

(cljs.core.async.t_cljs$core$async13453.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13453.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async13453.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13453.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null, topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async13453.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5804__auto__)){
var m = temp__5804__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async13453.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async13453.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async13453.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta13454","meta13454",22263890,null)], null);
}));

(cljs.core.async.t_cljs$core$async13453.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13453.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13453");

(cljs.core.async.t_cljs$core$async13453.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async13453");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13453.
 */
cljs.core.async.__GT_t_cljs$core$async13453 = (function cljs$core$async$__GT_t_cljs$core$async13453(ch,topic_fn,buf_fn,mults,ensure_mult,meta13454){
return (new cljs.core.async.t_cljs$core$async13453(ch,topic_fn,buf_fn,mults,ensure_mult,meta13454));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__13451 = arguments.length;
switch (G__13451) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__13448_SHARP_){
if(cljs.core.truth_((p1__13448_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__13448_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__13448_SHARP_.call(null, topic)))){
return p1__13448_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__13448_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null, topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async13453(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__12403__auto___14786 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_13544){
var state_val_13545 = (state_13544[(1)]);
if((state_val_13545 === (7))){
var inst_13536 = (state_13544[(2)]);
var state_13544__$1 = state_13544;
var statearr_13554_14787 = state_13544__$1;
(statearr_13554_14787[(2)] = inst_13536);

(statearr_13554_14787[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (20))){
var state_13544__$1 = state_13544;
var statearr_13555_14788 = state_13544__$1;
(statearr_13555_14788[(2)] = null);

(statearr_13555_14788[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (1))){
var state_13544__$1 = state_13544;
var statearr_13556_14789 = state_13544__$1;
(statearr_13556_14789[(2)] = null);

(statearr_13556_14789[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (24))){
var inst_13511 = (state_13544[(7)]);
var inst_13528 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_13511);
var state_13544__$1 = state_13544;
var statearr_13557_14790 = state_13544__$1;
(statearr_13557_14790[(2)] = inst_13528);

(statearr_13557_14790[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (4))){
var inst_13460 = (state_13544[(8)]);
var inst_13460__$1 = (state_13544[(2)]);
var inst_13461 = (inst_13460__$1 == null);
var state_13544__$1 = (function (){var statearr_13558 = state_13544;
(statearr_13558[(8)] = inst_13460__$1);

return statearr_13558;
})();
if(cljs.core.truth_(inst_13461)){
var statearr_13559_14794 = state_13544__$1;
(statearr_13559_14794[(1)] = (5));

} else {
var statearr_13560_14795 = state_13544__$1;
(statearr_13560_14795[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (15))){
var inst_13505 = (state_13544[(2)]);
var state_13544__$1 = state_13544;
var statearr_13561_14796 = state_13544__$1;
(statearr_13561_14796[(2)] = inst_13505);

(statearr_13561_14796[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (21))){
var inst_13533 = (state_13544[(2)]);
var state_13544__$1 = (function (){var statearr_13562 = state_13544;
(statearr_13562[(9)] = inst_13533);

return statearr_13562;
})();
var statearr_13563_14797 = state_13544__$1;
(statearr_13563_14797[(2)] = null);

(statearr_13563_14797[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (13))){
var inst_13486 = (state_13544[(10)]);
var inst_13489 = cljs.core.chunked_seq_QMARK_(inst_13486);
var state_13544__$1 = state_13544;
if(inst_13489){
var statearr_13566_14799 = state_13544__$1;
(statearr_13566_14799[(1)] = (16));

} else {
var statearr_13567_14800 = state_13544__$1;
(statearr_13567_14800[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (22))){
var inst_13521 = (state_13544[(2)]);
var state_13544__$1 = state_13544;
if(cljs.core.truth_(inst_13521)){
var statearr_13568_14801 = state_13544__$1;
(statearr_13568_14801[(1)] = (23));

} else {
var statearr_13569_14802 = state_13544__$1;
(statearr_13569_14802[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (6))){
var inst_13511 = (state_13544[(7)]);
var inst_13513 = (state_13544[(11)]);
var inst_13460 = (state_13544[(8)]);
var inst_13511__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_13460) : topic_fn.call(null, inst_13460));
var inst_13512 = cljs.core.deref(mults);
var inst_13513__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_13512,inst_13511__$1);
var state_13544__$1 = (function (){var statearr_13570 = state_13544;
(statearr_13570[(7)] = inst_13511__$1);

(statearr_13570[(11)] = inst_13513__$1);

return statearr_13570;
})();
if(cljs.core.truth_(inst_13513__$1)){
var statearr_13571_14803 = state_13544__$1;
(statearr_13571_14803[(1)] = (19));

} else {
var statearr_13572_14804 = state_13544__$1;
(statearr_13572_14804[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (25))){
var inst_13530 = (state_13544[(2)]);
var state_13544__$1 = state_13544;
var statearr_13573_14805 = state_13544__$1;
(statearr_13573_14805[(2)] = inst_13530);

(statearr_13573_14805[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (17))){
var inst_13486 = (state_13544[(10)]);
var inst_13496 = cljs.core.first(inst_13486);
var inst_13497 = cljs.core.async.muxch_STAR_(inst_13496);
var inst_13498 = cljs.core.async.close_BANG_(inst_13497);
var inst_13499 = cljs.core.next(inst_13486);
var inst_13470 = inst_13499;
var inst_13471 = null;
var inst_13472 = (0);
var inst_13473 = (0);
var state_13544__$1 = (function (){var statearr_13574 = state_13544;
(statearr_13574[(12)] = inst_13471);

(statearr_13574[(13)] = inst_13498);

(statearr_13574[(14)] = inst_13472);

(statearr_13574[(15)] = inst_13473);

(statearr_13574[(16)] = inst_13470);

return statearr_13574;
})();
var statearr_13575_14806 = state_13544__$1;
(statearr_13575_14806[(2)] = null);

(statearr_13575_14806[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (3))){
var inst_13538 = (state_13544[(2)]);
var state_13544__$1 = state_13544;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13544__$1,inst_13538);
} else {
if((state_val_13545 === (12))){
var inst_13507 = (state_13544[(2)]);
var state_13544__$1 = state_13544;
var statearr_13576_14808 = state_13544__$1;
(statearr_13576_14808[(2)] = inst_13507);

(statearr_13576_14808[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (2))){
var state_13544__$1 = state_13544;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13544__$1,(4),ch);
} else {
if((state_val_13545 === (23))){
var state_13544__$1 = state_13544;
var statearr_13585_14809 = state_13544__$1;
(statearr_13585_14809[(2)] = null);

(statearr_13585_14809[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (19))){
var inst_13513 = (state_13544[(11)]);
var inst_13460 = (state_13544[(8)]);
var inst_13519 = cljs.core.async.muxch_STAR_(inst_13513);
var state_13544__$1 = state_13544;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13544__$1,(22),inst_13519,inst_13460);
} else {
if((state_val_13545 === (11))){
var inst_13486 = (state_13544[(10)]);
var inst_13470 = (state_13544[(16)]);
var inst_13486__$1 = cljs.core.seq(inst_13470);
var state_13544__$1 = (function (){var statearr_13598 = state_13544;
(statearr_13598[(10)] = inst_13486__$1);

return statearr_13598;
})();
if(inst_13486__$1){
var statearr_13599_14810 = state_13544__$1;
(statearr_13599_14810[(1)] = (13));

} else {
var statearr_13600_14811 = state_13544__$1;
(statearr_13600_14811[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (9))){
var inst_13509 = (state_13544[(2)]);
var state_13544__$1 = state_13544;
var statearr_13601_14812 = state_13544__$1;
(statearr_13601_14812[(2)] = inst_13509);

(statearr_13601_14812[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (5))){
var inst_13467 = cljs.core.deref(mults);
var inst_13468 = cljs.core.vals(inst_13467);
var inst_13469 = cljs.core.seq(inst_13468);
var inst_13470 = inst_13469;
var inst_13471 = null;
var inst_13472 = (0);
var inst_13473 = (0);
var state_13544__$1 = (function (){var statearr_13602 = state_13544;
(statearr_13602[(12)] = inst_13471);

(statearr_13602[(14)] = inst_13472);

(statearr_13602[(15)] = inst_13473);

(statearr_13602[(16)] = inst_13470);

return statearr_13602;
})();
var statearr_13603_14816 = state_13544__$1;
(statearr_13603_14816[(2)] = null);

(statearr_13603_14816[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (14))){
var state_13544__$1 = state_13544;
var statearr_13607_14817 = state_13544__$1;
(statearr_13607_14817[(2)] = null);

(statearr_13607_14817[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (16))){
var inst_13486 = (state_13544[(10)]);
var inst_13491 = cljs.core.chunk_first(inst_13486);
var inst_13492 = cljs.core.chunk_rest(inst_13486);
var inst_13493 = cljs.core.count(inst_13491);
var inst_13470 = inst_13492;
var inst_13471 = inst_13491;
var inst_13472 = inst_13493;
var inst_13473 = (0);
var state_13544__$1 = (function (){var statearr_13608 = state_13544;
(statearr_13608[(12)] = inst_13471);

(statearr_13608[(14)] = inst_13472);

(statearr_13608[(15)] = inst_13473);

(statearr_13608[(16)] = inst_13470);

return statearr_13608;
})();
var statearr_13609_14818 = state_13544__$1;
(statearr_13609_14818[(2)] = null);

(statearr_13609_14818[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (10))){
var inst_13471 = (state_13544[(12)]);
var inst_13472 = (state_13544[(14)]);
var inst_13473 = (state_13544[(15)]);
var inst_13470 = (state_13544[(16)]);
var inst_13478 = cljs.core._nth(inst_13471,inst_13473);
var inst_13479 = cljs.core.async.muxch_STAR_(inst_13478);
var inst_13480 = cljs.core.async.close_BANG_(inst_13479);
var inst_13481 = (inst_13473 + (1));
var tmp13604 = inst_13471;
var tmp13605 = inst_13472;
var tmp13606 = inst_13470;
var inst_13470__$1 = tmp13606;
var inst_13471__$1 = tmp13604;
var inst_13472__$1 = tmp13605;
var inst_13473__$1 = inst_13481;
var state_13544__$1 = (function (){var statearr_13610 = state_13544;
(statearr_13610[(12)] = inst_13471__$1);

(statearr_13610[(14)] = inst_13472__$1);

(statearr_13610[(15)] = inst_13473__$1);

(statearr_13610[(17)] = inst_13480);

(statearr_13610[(16)] = inst_13470__$1);

return statearr_13610;
})();
var statearr_13611_14819 = state_13544__$1;
(statearr_13611_14819[(2)] = null);

(statearr_13611_14819[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (18))){
var inst_13502 = (state_13544[(2)]);
var state_13544__$1 = state_13544;
var statearr_13612_14820 = state_13544__$1;
(statearr_13612_14820[(2)] = inst_13502);

(statearr_13612_14820[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13545 === (8))){
var inst_13472 = (state_13544[(14)]);
var inst_13473 = (state_13544[(15)]);
var inst_13475 = (inst_13473 < inst_13472);
var inst_13476 = inst_13475;
var state_13544__$1 = state_13544;
if(cljs.core.truth_(inst_13476)){
var statearr_13613_14821 = state_13544__$1;
(statearr_13613_14821[(1)] = (10));

} else {
var statearr_13614_14824 = state_13544__$1;
(statearr_13614_14824[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12298__auto__ = null;
var cljs$core$async$state_machine__12298__auto____0 = (function (){
var statearr_13615 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13615[(0)] = cljs$core$async$state_machine__12298__auto__);

(statearr_13615[(1)] = (1));

return statearr_13615;
});
var cljs$core$async$state_machine__12298__auto____1 = (function (state_13544){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_13544);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e13616){var ex__12301__auto__ = e13616;
var statearr_13617_14825 = state_13544;
(statearr_13617_14825[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_13544[(4)]))){
var statearr_13618_14826 = state_13544;
(statearr_13618_14826[(1)] = cljs.core.first((state_13544[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14827 = state_13544;
state_13544 = G__14827;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$state_machine__12298__auto__ = function(state_13544){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12298__auto____1.call(this,state_13544);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12298__auto____0;
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12298__auto____1;
return cljs$core$async$state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_13619 = f__12404__auto__();
(statearr_13619[(6)] = c__12403__auto___14786);

return statearr_13619;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__13621 = arguments.length;
switch (G__13621) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__13624 = arguments.length;
switch (G__13624) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__13627 = arguments.length;
switch (G__13627) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__12403__auto___14858 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_13671){
var state_val_13672 = (state_13671[(1)]);
if((state_val_13672 === (7))){
var state_13671__$1 = state_13671;
var statearr_13674_14859 = state_13671__$1;
(statearr_13674_14859[(2)] = null);

(statearr_13674_14859[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (1))){
var state_13671__$1 = state_13671;
var statearr_13675_14860 = state_13671__$1;
(statearr_13675_14860[(2)] = null);

(statearr_13675_14860[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (4))){
var inst_13630 = (state_13671[(7)]);
var inst_13631 = (state_13671[(8)]);
var inst_13633 = (inst_13631 < inst_13630);
var state_13671__$1 = state_13671;
if(cljs.core.truth_(inst_13633)){
var statearr_13676_14861 = state_13671__$1;
(statearr_13676_14861[(1)] = (6));

} else {
var statearr_13677_14862 = state_13671__$1;
(statearr_13677_14862[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (15))){
var inst_13657 = (state_13671[(9)]);
var inst_13662 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_13657);
var state_13671__$1 = state_13671;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13671__$1,(17),out,inst_13662);
} else {
if((state_val_13672 === (13))){
var inst_13657 = (state_13671[(9)]);
var inst_13657__$1 = (state_13671[(2)]);
var inst_13658 = cljs.core.some(cljs.core.nil_QMARK_,inst_13657__$1);
var state_13671__$1 = (function (){var statearr_13678 = state_13671;
(statearr_13678[(9)] = inst_13657__$1);

return statearr_13678;
})();
if(cljs.core.truth_(inst_13658)){
var statearr_13679_14867 = state_13671__$1;
(statearr_13679_14867[(1)] = (14));

} else {
var statearr_13680_14868 = state_13671__$1;
(statearr_13680_14868[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (6))){
var state_13671__$1 = state_13671;
var statearr_13681_14869 = state_13671__$1;
(statearr_13681_14869[(2)] = null);

(statearr_13681_14869[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (17))){
var inst_13664 = (state_13671[(2)]);
var state_13671__$1 = (function (){var statearr_13683 = state_13671;
(statearr_13683[(10)] = inst_13664);

return statearr_13683;
})();
var statearr_13684_14870 = state_13671__$1;
(statearr_13684_14870[(2)] = null);

(statearr_13684_14870[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (3))){
var inst_13669 = (state_13671[(2)]);
var state_13671__$1 = state_13671;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13671__$1,inst_13669);
} else {
if((state_val_13672 === (12))){
var _ = (function (){var statearr_13685 = state_13671;
(statearr_13685[(4)] = cljs.core.rest((state_13671[(4)])));

return statearr_13685;
})();
var state_13671__$1 = state_13671;
var ex13682 = (state_13671__$1[(2)]);
var statearr_13686_14871 = state_13671__$1;
(statearr_13686_14871[(5)] = ex13682);


if((ex13682 instanceof Object)){
var statearr_13687_14872 = state_13671__$1;
(statearr_13687_14872[(1)] = (11));

(statearr_13687_14872[(5)] = null);

} else {
throw ex13682;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (2))){
var inst_13629 = cljs.core.reset_BANG_(dctr,cnt);
var inst_13630 = cnt;
var inst_13631 = (0);
var state_13671__$1 = (function (){var statearr_13688 = state_13671;
(statearr_13688[(7)] = inst_13630);

(statearr_13688[(11)] = inst_13629);

(statearr_13688[(8)] = inst_13631);

return statearr_13688;
})();
var statearr_13689_14873 = state_13671__$1;
(statearr_13689_14873[(2)] = null);

(statearr_13689_14873[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (11))){
var inst_13636 = (state_13671[(2)]);
var inst_13637 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_13671__$1 = (function (){var statearr_13696 = state_13671;
(statearr_13696[(12)] = inst_13636);

return statearr_13696;
})();
var statearr_13697_14876 = state_13671__$1;
(statearr_13697_14876[(2)] = inst_13637);

(statearr_13697_14876[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (9))){
var inst_13631 = (state_13671[(8)]);
var _ = (function (){var statearr_13704 = state_13671;
(statearr_13704[(4)] = cljs.core.cons((12),(state_13671[(4)])));

return statearr_13704;
})();
var inst_13643 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_13631) : chs__$1.call(null, inst_13631));
var inst_13644 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_13631) : done.call(null, inst_13631));
var inst_13645 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_13643,inst_13644);
var ___$1 = (function (){var statearr_13706 = state_13671;
(statearr_13706[(4)] = cljs.core.rest((state_13671[(4)])));

return statearr_13706;
})();
var state_13671__$1 = state_13671;
var statearr_13707_14879 = state_13671__$1;
(statearr_13707_14879[(2)] = inst_13645);

(statearr_13707_14879[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (5))){
var inst_13655 = (state_13671[(2)]);
var state_13671__$1 = (function (){var statearr_13713 = state_13671;
(statearr_13713[(13)] = inst_13655);

return statearr_13713;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13671__$1,(13),dchan);
} else {
if((state_val_13672 === (14))){
var inst_13660 = cljs.core.async.close_BANG_(out);
var state_13671__$1 = state_13671;
var statearr_13721_14880 = state_13671__$1;
(statearr_13721_14880[(2)] = inst_13660);

(statearr_13721_14880[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (16))){
var inst_13667 = (state_13671[(2)]);
var state_13671__$1 = state_13671;
var statearr_13725_14882 = state_13671__$1;
(statearr_13725_14882[(2)] = inst_13667);

(statearr_13725_14882[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (10))){
var inst_13631 = (state_13671[(8)]);
var inst_13648 = (state_13671[(2)]);
var inst_13649 = (inst_13631 + (1));
var inst_13631__$1 = inst_13649;
var state_13671__$1 = (function (){var statearr_13729 = state_13671;
(statearr_13729[(14)] = inst_13648);

(statearr_13729[(8)] = inst_13631__$1);

return statearr_13729;
})();
var statearr_13733_14884 = state_13671__$1;
(statearr_13733_14884[(2)] = null);

(statearr_13733_14884[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13672 === (8))){
var inst_13653 = (state_13671[(2)]);
var state_13671__$1 = state_13671;
var statearr_13737_14885 = state_13671__$1;
(statearr_13737_14885[(2)] = inst_13653);

(statearr_13737_14885[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12298__auto__ = null;
var cljs$core$async$state_machine__12298__auto____0 = (function (){
var statearr_13739 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13739[(0)] = cljs$core$async$state_machine__12298__auto__);

(statearr_13739[(1)] = (1));

return statearr_13739;
});
var cljs$core$async$state_machine__12298__auto____1 = (function (state_13671){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_13671);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e13744){var ex__12301__auto__ = e13744;
var statearr_13745_14888 = state_13671;
(statearr_13745_14888[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_13671[(4)]))){
var statearr_13746_14889 = state_13671;
(statearr_13746_14889[(1)] = cljs.core.first((state_13671[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14890 = state_13671;
state_13671 = G__14890;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$state_machine__12298__auto__ = function(state_13671){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12298__auto____1.call(this,state_13671);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12298__auto____0;
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12298__auto____1;
return cljs$core$async$state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_13752 = f__12404__auto__();
(statearr_13752[(6)] = c__12403__auto___14858);

return statearr_13752;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__13764 = arguments.length;
switch (G__13764) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12403__auto___14896 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_13829){
var state_val_13830 = (state_13829[(1)]);
if((state_val_13830 === (7))){
var inst_13805 = (state_13829[(7)]);
var inst_13804 = (state_13829[(8)]);
var inst_13804__$1 = (state_13829[(2)]);
var inst_13805__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13804__$1,(0),null);
var inst_13806 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13804__$1,(1),null);
var inst_13807 = (inst_13805__$1 == null);
var state_13829__$1 = (function (){var statearr_13834 = state_13829;
(statearr_13834[(7)] = inst_13805__$1);

(statearr_13834[(8)] = inst_13804__$1);

(statearr_13834[(9)] = inst_13806);

return statearr_13834;
})();
if(cljs.core.truth_(inst_13807)){
var statearr_13837_14897 = state_13829__$1;
(statearr_13837_14897[(1)] = (8));

} else {
var statearr_13838_14898 = state_13829__$1;
(statearr_13838_14898[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13830 === (1))){
var inst_13794 = cljs.core.vec(chs);
var inst_13795 = inst_13794;
var state_13829__$1 = (function (){var statearr_13839 = state_13829;
(statearr_13839[(10)] = inst_13795);

return statearr_13839;
})();
var statearr_13840_14899 = state_13829__$1;
(statearr_13840_14899[(2)] = null);

(statearr_13840_14899[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13830 === (4))){
var inst_13795 = (state_13829[(10)]);
var state_13829__$1 = state_13829;
return cljs.core.async.ioc_alts_BANG_(state_13829__$1,(7),inst_13795);
} else {
if((state_val_13830 === (6))){
var inst_13825 = (state_13829[(2)]);
var state_13829__$1 = state_13829;
var statearr_13842_14900 = state_13829__$1;
(statearr_13842_14900[(2)] = inst_13825);

(statearr_13842_14900[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13830 === (3))){
var inst_13827 = (state_13829[(2)]);
var state_13829__$1 = state_13829;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13829__$1,inst_13827);
} else {
if((state_val_13830 === (2))){
var inst_13795 = (state_13829[(10)]);
var inst_13797 = cljs.core.count(inst_13795);
var inst_13798 = (inst_13797 > (0));
var state_13829__$1 = state_13829;
if(cljs.core.truth_(inst_13798)){
var statearr_13844_14901 = state_13829__$1;
(statearr_13844_14901[(1)] = (4));

} else {
var statearr_13845_14902 = state_13829__$1;
(statearr_13845_14902[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13830 === (11))){
var inst_13795 = (state_13829[(10)]);
var inst_13818 = (state_13829[(2)]);
var tmp13843 = inst_13795;
var inst_13795__$1 = tmp13843;
var state_13829__$1 = (function (){var statearr_13846 = state_13829;
(statearr_13846[(11)] = inst_13818);

(statearr_13846[(10)] = inst_13795__$1);

return statearr_13846;
})();
var statearr_13847_14903 = state_13829__$1;
(statearr_13847_14903[(2)] = null);

(statearr_13847_14903[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13830 === (9))){
var inst_13805 = (state_13829[(7)]);
var state_13829__$1 = state_13829;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13829__$1,(11),out,inst_13805);
} else {
if((state_val_13830 === (5))){
var inst_13823 = cljs.core.async.close_BANG_(out);
var state_13829__$1 = state_13829;
var statearr_13848_14904 = state_13829__$1;
(statearr_13848_14904[(2)] = inst_13823);

(statearr_13848_14904[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13830 === (10))){
var inst_13821 = (state_13829[(2)]);
var state_13829__$1 = state_13829;
var statearr_13850_14905 = state_13829__$1;
(statearr_13850_14905[(2)] = inst_13821);

(statearr_13850_14905[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13830 === (8))){
var inst_13805 = (state_13829[(7)]);
var inst_13795 = (state_13829[(10)]);
var inst_13804 = (state_13829[(8)]);
var inst_13806 = (state_13829[(9)]);
var inst_13813 = (function (){var cs = inst_13795;
var vec__13800 = inst_13804;
var v = inst_13805;
var c = inst_13806;
return (function (p1__13755_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__13755_SHARP_);
});
})();
var inst_13814 = cljs.core.filterv(inst_13813,inst_13795);
var inst_13795__$1 = inst_13814;
var state_13829__$1 = (function (){var statearr_13856 = state_13829;
(statearr_13856[(10)] = inst_13795__$1);

return statearr_13856;
})();
var statearr_13863_14907 = state_13829__$1;
(statearr_13863_14907[(2)] = null);

(statearr_13863_14907[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12298__auto__ = null;
var cljs$core$async$state_machine__12298__auto____0 = (function (){
var statearr_13873 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13873[(0)] = cljs$core$async$state_machine__12298__auto__);

(statearr_13873[(1)] = (1));

return statearr_13873;
});
var cljs$core$async$state_machine__12298__auto____1 = (function (state_13829){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_13829);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e13874){var ex__12301__auto__ = e13874;
var statearr_13875_14909 = state_13829;
(statearr_13875_14909[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_13829[(4)]))){
var statearr_13876_14910 = state_13829;
(statearr_13876_14910[(1)] = cljs.core.first((state_13829[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14911 = state_13829;
state_13829 = G__14911;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$state_machine__12298__auto__ = function(state_13829){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12298__auto____1.call(this,state_13829);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12298__auto____0;
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12298__auto____1;
return cljs$core$async$state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_13878 = f__12404__auto__();
(statearr_13878[(6)] = c__12403__auto___14896);

return statearr_13878;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__13886 = arguments.length;
switch (G__13886) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12403__auto___14916 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_13932){
var state_val_13933 = (state_13932[(1)]);
if((state_val_13933 === (7))){
var inst_13908 = (state_13932[(7)]);
var inst_13908__$1 = (state_13932[(2)]);
var inst_13909 = (inst_13908__$1 == null);
var inst_13910 = cljs.core.not(inst_13909);
var state_13932__$1 = (function (){var statearr_13944 = state_13932;
(statearr_13944[(7)] = inst_13908__$1);

return statearr_13944;
})();
if(inst_13910){
var statearr_13945_14917 = state_13932__$1;
(statearr_13945_14917[(1)] = (8));

} else {
var statearr_13946_14918 = state_13932__$1;
(statearr_13946_14918[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13933 === (1))){
var inst_13899 = (0);
var state_13932__$1 = (function (){var statearr_13953 = state_13932;
(statearr_13953[(8)] = inst_13899);

return statearr_13953;
})();
var statearr_13954_14919 = state_13932__$1;
(statearr_13954_14919[(2)] = null);

(statearr_13954_14919[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13933 === (4))){
var state_13932__$1 = state_13932;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13932__$1,(7),ch);
} else {
if((state_val_13933 === (6))){
var inst_13921 = (state_13932[(2)]);
var state_13932__$1 = state_13932;
var statearr_13965_14920 = state_13932__$1;
(statearr_13965_14920[(2)] = inst_13921);

(statearr_13965_14920[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13933 === (3))){
var inst_13923 = (state_13932[(2)]);
var inst_13924 = cljs.core.async.close_BANG_(out);
var state_13932__$1 = (function (){var statearr_13972 = state_13932;
(statearr_13972[(9)] = inst_13923);

return statearr_13972;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_13932__$1,inst_13924);
} else {
if((state_val_13933 === (2))){
var inst_13899 = (state_13932[(8)]);
var inst_13901 = (inst_13899 < n);
var state_13932__$1 = state_13932;
if(cljs.core.truth_(inst_13901)){
var statearr_13973_14928 = state_13932__$1;
(statearr_13973_14928[(1)] = (4));

} else {
var statearr_13974_14929 = state_13932__$1;
(statearr_13974_14929[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13933 === (11))){
var inst_13899 = (state_13932[(8)]);
var inst_13913 = (state_13932[(2)]);
var inst_13914 = (inst_13899 + (1));
var inst_13899__$1 = inst_13914;
var state_13932__$1 = (function (){var statearr_13975 = state_13932;
(statearr_13975[(8)] = inst_13899__$1);

(statearr_13975[(10)] = inst_13913);

return statearr_13975;
})();
var statearr_13976_14930 = state_13932__$1;
(statearr_13976_14930[(2)] = null);

(statearr_13976_14930[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13933 === (9))){
var state_13932__$1 = state_13932;
var statearr_13977_14935 = state_13932__$1;
(statearr_13977_14935[(2)] = null);

(statearr_13977_14935[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13933 === (5))){
var state_13932__$1 = state_13932;
var statearr_13978_14936 = state_13932__$1;
(statearr_13978_14936[(2)] = null);

(statearr_13978_14936[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13933 === (10))){
var inst_13918 = (state_13932[(2)]);
var state_13932__$1 = state_13932;
var statearr_13979_14937 = state_13932__$1;
(statearr_13979_14937[(2)] = inst_13918);

(statearr_13979_14937[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13933 === (8))){
var inst_13908 = (state_13932[(7)]);
var state_13932__$1 = state_13932;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13932__$1,(11),out,inst_13908);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12298__auto__ = null;
var cljs$core$async$state_machine__12298__auto____0 = (function (){
var statearr_13981 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_13981[(0)] = cljs$core$async$state_machine__12298__auto__);

(statearr_13981[(1)] = (1));

return statearr_13981;
});
var cljs$core$async$state_machine__12298__auto____1 = (function (state_13932){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_13932);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e13982){var ex__12301__auto__ = e13982;
var statearr_13983_14938 = state_13932;
(statearr_13983_14938[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_13932[(4)]))){
var statearr_13984_14939 = state_13932;
(statearr_13984_14939[(1)] = cljs.core.first((state_13932[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14940 = state_13932;
state_13932 = G__14940;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$state_machine__12298__auto__ = function(state_13932){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12298__auto____1.call(this,state_13932);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12298__auto____0;
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12298__auto____1;
return cljs$core$async$state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_13985 = f__12404__auto__();
(statearr_13985[(6)] = c__12403__auto___14916);

return statearr_13985;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13991 = (function (f,ch,meta13988,_,fn1,meta13992){
this.f = f;
this.ch = ch;
this.meta13988 = meta13988;
this._ = _;
this.fn1 = fn1;
this.meta13992 = meta13992;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13991.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13993,meta13992__$1){
var self__ = this;
var _13993__$1 = this;
return (new cljs.core.async.t_cljs$core$async13991(self__.f,self__.ch,self__.meta13988,self__._,self__.fn1,meta13992__$1));
}));

(cljs.core.async.t_cljs$core$async13991.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13993){
var self__ = this;
var _13993__$1 = this;
return self__.meta13992;
}));

(cljs.core.async.t_cljs$core$async13991.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13991.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async13991.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async13991.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__13986_SHARP_){
var G__13994 = (((p1__13986_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__13986_SHARP_) : self__.f.call(null, p1__13986_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__13994) : f1.call(null, G__13994));
});
}));

(cljs.core.async.t_cljs$core$async13991.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta13988","meta13988",869177250,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async13987","cljs.core.async/t_cljs$core$async13987",1792546490,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta13992","meta13992",640299222,null)], null);
}));

(cljs.core.async.t_cljs$core$async13991.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13991.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13991");

(cljs.core.async.t_cljs$core$async13991.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async13991");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13991.
 */
cljs.core.async.__GT_t_cljs$core$async13991 = (function cljs$core$async$__GT_t_cljs$core$async13991(f,ch,meta13988,_,fn1,meta13992){
return (new cljs.core.async.t_cljs$core$async13991(f,ch,meta13988,_,fn1,meta13992));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13987 = (function (f,ch,meta13988){
this.f = f;
this.ch = ch;
this.meta13988 = meta13988;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13987.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13989,meta13988__$1){
var self__ = this;
var _13989__$1 = this;
return (new cljs.core.async.t_cljs$core$async13987(self__.f,self__.ch,meta13988__$1));
}));

(cljs.core.async.t_cljs$core$async13987.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13989){
var self__ = this;
var _13989__$1 = this;
return self__.meta13988;
}));

(cljs.core.async.t_cljs$core$async13987.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13987.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async13987.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async13987.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13987.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async13991(self__.f,self__.ch,self__.meta13988,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__13998 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__13998) : self__.f.call(null, G__13998));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async13987.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13987.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async13987.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta13988","meta13988",869177250,null)], null);
}));

(cljs.core.async.t_cljs$core$async13987.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13987.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13987");

(cljs.core.async.t_cljs$core$async13987.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async13987");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13987.
 */
cljs.core.async.__GT_t_cljs$core$async13987 = (function cljs$core$async$__GT_t_cljs$core$async13987(f,ch,meta13988){
return (new cljs.core.async.t_cljs$core$async13987(f,ch,meta13988));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async13987(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14002 = (function (f,ch,meta14003){
this.f = f;
this.ch = ch;
this.meta14003 = meta14003;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14002.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14004,meta14003__$1){
var self__ = this;
var _14004__$1 = this;
return (new cljs.core.async.t_cljs$core$async14002(self__.f,self__.ch,meta14003__$1));
}));

(cljs.core.async.t_cljs$core$async14002.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14004){
var self__ = this;
var _14004__$1 = this;
return self__.meta14003;
}));

(cljs.core.async.t_cljs$core$async14002.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14002.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14002.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14002.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async14002.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14002.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null, val)),fn1);
}));

(cljs.core.async.t_cljs$core$async14002.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14003","meta14003",-2054405533,null)], null);
}));

(cljs.core.async.t_cljs$core$async14002.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14002.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14002");

(cljs.core.async.t_cljs$core$async14002.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14002");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14002.
 */
cljs.core.async.__GT_t_cljs$core$async14002 = (function cljs$core$async$__GT_t_cljs$core$async14002(f,ch,meta14003){
return (new cljs.core.async.t_cljs$core$async14002(f,ch,meta14003));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async14002(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14013 = (function (p,ch,meta14014){
this.p = p;
this.ch = ch;
this.meta14014 = meta14014;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14013.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14015,meta14014__$1){
var self__ = this;
var _14015__$1 = this;
return (new cljs.core.async.t_cljs$core$async14013(self__.p,self__.ch,meta14014__$1));
}));

(cljs.core.async.t_cljs$core$async14013.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14015){
var self__ = this;
var _14015__$1 = this;
return self__.meta14014;
}));

(cljs.core.async.t_cljs$core$async14013.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14013.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14013.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14013.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14013.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async14013.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14013.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null, val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async14013.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14014","meta14014",-580122801,null)], null);
}));

(cljs.core.async.t_cljs$core$async14013.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14013.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14013");

(cljs.core.async.t_cljs$core$async14013.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14013");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14013.
 */
cljs.core.async.__GT_t_cljs$core$async14013 = (function cljs$core$async$__GT_t_cljs$core$async14013(p,ch,meta14014){
return (new cljs.core.async.t_cljs$core$async14013(p,ch,meta14014));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async14013(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__14022 = arguments.length;
switch (G__14022) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12403__auto___14945 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_14047){
var state_val_14048 = (state_14047[(1)]);
if((state_val_14048 === (7))){
var inst_14043 = (state_14047[(2)]);
var state_14047__$1 = state_14047;
var statearr_14049_14946 = state_14047__$1;
(statearr_14049_14946[(2)] = inst_14043);

(statearr_14049_14946[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14048 === (1))){
var state_14047__$1 = state_14047;
var statearr_14050_14947 = state_14047__$1;
(statearr_14050_14947[(2)] = null);

(statearr_14050_14947[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14048 === (4))){
var inst_14026 = (state_14047[(7)]);
var inst_14026__$1 = (state_14047[(2)]);
var inst_14027 = (inst_14026__$1 == null);
var state_14047__$1 = (function (){var statearr_14051 = state_14047;
(statearr_14051[(7)] = inst_14026__$1);

return statearr_14051;
})();
if(cljs.core.truth_(inst_14027)){
var statearr_14052_14948 = state_14047__$1;
(statearr_14052_14948[(1)] = (5));

} else {
var statearr_14053_14949 = state_14047__$1;
(statearr_14053_14949[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14048 === (6))){
var inst_14026 = (state_14047[(7)]);
var inst_14034 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_14026) : p.call(null, inst_14026));
var state_14047__$1 = state_14047;
if(cljs.core.truth_(inst_14034)){
var statearr_14054_14954 = state_14047__$1;
(statearr_14054_14954[(1)] = (8));

} else {
var statearr_14055_14955 = state_14047__$1;
(statearr_14055_14955[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14048 === (3))){
var inst_14045 = (state_14047[(2)]);
var state_14047__$1 = state_14047;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14047__$1,inst_14045);
} else {
if((state_val_14048 === (2))){
var state_14047__$1 = state_14047;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14047__$1,(4),ch);
} else {
if((state_val_14048 === (11))){
var inst_14037 = (state_14047[(2)]);
var state_14047__$1 = state_14047;
var statearr_14056_14956 = state_14047__$1;
(statearr_14056_14956[(2)] = inst_14037);

(statearr_14056_14956[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14048 === (9))){
var state_14047__$1 = state_14047;
var statearr_14057_14957 = state_14047__$1;
(statearr_14057_14957[(2)] = null);

(statearr_14057_14957[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14048 === (5))){
var inst_14029 = cljs.core.async.close_BANG_(out);
var state_14047__$1 = state_14047;
var statearr_14058_14958 = state_14047__$1;
(statearr_14058_14958[(2)] = inst_14029);

(statearr_14058_14958[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14048 === (10))){
var inst_14040 = (state_14047[(2)]);
var state_14047__$1 = (function (){var statearr_14060 = state_14047;
(statearr_14060[(8)] = inst_14040);

return statearr_14060;
})();
var statearr_14061_14960 = state_14047__$1;
(statearr_14061_14960[(2)] = null);

(statearr_14061_14960[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14048 === (8))){
var inst_14026 = (state_14047[(7)]);
var state_14047__$1 = state_14047;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14047__$1,(11),out,inst_14026);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12298__auto__ = null;
var cljs$core$async$state_machine__12298__auto____0 = (function (){
var statearr_14062 = [null,null,null,null,null,null,null,null,null];
(statearr_14062[(0)] = cljs$core$async$state_machine__12298__auto__);

(statearr_14062[(1)] = (1));

return statearr_14062;
});
var cljs$core$async$state_machine__12298__auto____1 = (function (state_14047){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_14047);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e14063){var ex__12301__auto__ = e14063;
var statearr_14064_14961 = state_14047;
(statearr_14064_14961[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_14047[(4)]))){
var statearr_14065_14962 = state_14047;
(statearr_14065_14962[(1)] = cljs.core.first((state_14047[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14963 = state_14047;
state_14047 = G__14963;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$state_machine__12298__auto__ = function(state_14047){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12298__auto____1.call(this,state_14047);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12298__auto____0;
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12298__auto____1;
return cljs$core$async$state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_14066 = f__12404__auto__();
(statearr_14066[(6)] = c__12403__auto___14945);

return statearr_14066;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__14068 = arguments.length;
switch (G__14068) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__12403__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_14136){
var state_val_14137 = (state_14136[(1)]);
if((state_val_14137 === (7))){
var inst_14132 = (state_14136[(2)]);
var state_14136__$1 = state_14136;
var statearr_14142_14965 = state_14136__$1;
(statearr_14142_14965[(2)] = inst_14132);

(statearr_14142_14965[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (20))){
var inst_14101 = (state_14136[(7)]);
var inst_14113 = (state_14136[(2)]);
var inst_14114 = cljs.core.next(inst_14101);
var inst_14087 = inst_14114;
var inst_14088 = null;
var inst_14089 = (0);
var inst_14090 = (0);
var state_14136__$1 = (function (){var statearr_14143 = state_14136;
(statearr_14143[(8)] = inst_14088);

(statearr_14143[(9)] = inst_14090);

(statearr_14143[(10)] = inst_14089);

(statearr_14143[(11)] = inst_14113);

(statearr_14143[(12)] = inst_14087);

return statearr_14143;
})();
var statearr_14144_14966 = state_14136__$1;
(statearr_14144_14966[(2)] = null);

(statearr_14144_14966[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (1))){
var state_14136__$1 = state_14136;
var statearr_14145_14967 = state_14136__$1;
(statearr_14145_14967[(2)] = null);

(statearr_14145_14967[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (4))){
var inst_14076 = (state_14136[(13)]);
var inst_14076__$1 = (state_14136[(2)]);
var inst_14077 = (inst_14076__$1 == null);
var state_14136__$1 = (function (){var statearr_14146 = state_14136;
(statearr_14146[(13)] = inst_14076__$1);

return statearr_14146;
})();
if(cljs.core.truth_(inst_14077)){
var statearr_14147_14969 = state_14136__$1;
(statearr_14147_14969[(1)] = (5));

} else {
var statearr_14148_14970 = state_14136__$1;
(statearr_14148_14970[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (15))){
var state_14136__$1 = state_14136;
var statearr_14152_14971 = state_14136__$1;
(statearr_14152_14971[(2)] = null);

(statearr_14152_14971[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (21))){
var state_14136__$1 = state_14136;
var statearr_14153_14972 = state_14136__$1;
(statearr_14153_14972[(2)] = null);

(statearr_14153_14972[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (13))){
var inst_14088 = (state_14136[(8)]);
var inst_14090 = (state_14136[(9)]);
var inst_14089 = (state_14136[(10)]);
var inst_14087 = (state_14136[(12)]);
var inst_14097 = (state_14136[(2)]);
var inst_14098 = (inst_14090 + (1));
var tmp14149 = inst_14088;
var tmp14150 = inst_14089;
var tmp14151 = inst_14087;
var inst_14087__$1 = tmp14151;
var inst_14088__$1 = tmp14149;
var inst_14089__$1 = tmp14150;
var inst_14090__$1 = inst_14098;
var state_14136__$1 = (function (){var statearr_14154 = state_14136;
(statearr_14154[(8)] = inst_14088__$1);

(statearr_14154[(9)] = inst_14090__$1);

(statearr_14154[(10)] = inst_14089__$1);

(statearr_14154[(14)] = inst_14097);

(statearr_14154[(12)] = inst_14087__$1);

return statearr_14154;
})();
var statearr_14155_14977 = state_14136__$1;
(statearr_14155_14977[(2)] = null);

(statearr_14155_14977[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (22))){
var state_14136__$1 = state_14136;
var statearr_14156_14978 = state_14136__$1;
(statearr_14156_14978[(2)] = null);

(statearr_14156_14978[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (6))){
var inst_14076 = (state_14136[(13)]);
var inst_14085 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_14076) : f.call(null, inst_14076));
var inst_14086 = cljs.core.seq(inst_14085);
var inst_14087 = inst_14086;
var inst_14088 = null;
var inst_14089 = (0);
var inst_14090 = (0);
var state_14136__$1 = (function (){var statearr_14157 = state_14136;
(statearr_14157[(8)] = inst_14088);

(statearr_14157[(9)] = inst_14090);

(statearr_14157[(10)] = inst_14089);

(statearr_14157[(12)] = inst_14087);

return statearr_14157;
})();
var statearr_14158_14979 = state_14136__$1;
(statearr_14158_14979[(2)] = null);

(statearr_14158_14979[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (17))){
var inst_14101 = (state_14136[(7)]);
var inst_14106 = cljs.core.chunk_first(inst_14101);
var inst_14107 = cljs.core.chunk_rest(inst_14101);
var inst_14108 = cljs.core.count(inst_14106);
var inst_14087 = inst_14107;
var inst_14088 = inst_14106;
var inst_14089 = inst_14108;
var inst_14090 = (0);
var state_14136__$1 = (function (){var statearr_14159 = state_14136;
(statearr_14159[(8)] = inst_14088);

(statearr_14159[(9)] = inst_14090);

(statearr_14159[(10)] = inst_14089);

(statearr_14159[(12)] = inst_14087);

return statearr_14159;
})();
var statearr_14160_14984 = state_14136__$1;
(statearr_14160_14984[(2)] = null);

(statearr_14160_14984[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (3))){
var inst_14134 = (state_14136[(2)]);
var state_14136__$1 = state_14136;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14136__$1,inst_14134);
} else {
if((state_val_14137 === (12))){
var inst_14122 = (state_14136[(2)]);
var state_14136__$1 = state_14136;
var statearr_14161_14985 = state_14136__$1;
(statearr_14161_14985[(2)] = inst_14122);

(statearr_14161_14985[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (2))){
var state_14136__$1 = state_14136;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14136__$1,(4),in$);
} else {
if((state_val_14137 === (23))){
var inst_14130 = (state_14136[(2)]);
var state_14136__$1 = state_14136;
var statearr_14162_14986 = state_14136__$1;
(statearr_14162_14986[(2)] = inst_14130);

(statearr_14162_14986[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (19))){
var inst_14117 = (state_14136[(2)]);
var state_14136__$1 = state_14136;
var statearr_14163_14987 = state_14136__$1;
(statearr_14163_14987[(2)] = inst_14117);

(statearr_14163_14987[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (11))){
var inst_14101 = (state_14136[(7)]);
var inst_14087 = (state_14136[(12)]);
var inst_14101__$1 = cljs.core.seq(inst_14087);
var state_14136__$1 = (function (){var statearr_14164 = state_14136;
(statearr_14164[(7)] = inst_14101__$1);

return statearr_14164;
})();
if(inst_14101__$1){
var statearr_14165_14988 = state_14136__$1;
(statearr_14165_14988[(1)] = (14));

} else {
var statearr_14166_14989 = state_14136__$1;
(statearr_14166_14989[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (9))){
var inst_14124 = (state_14136[(2)]);
var inst_14125 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_14136__$1 = (function (){var statearr_14167 = state_14136;
(statearr_14167[(15)] = inst_14124);

return statearr_14167;
})();
if(cljs.core.truth_(inst_14125)){
var statearr_14168_14990 = state_14136__$1;
(statearr_14168_14990[(1)] = (21));

} else {
var statearr_14169_14991 = state_14136__$1;
(statearr_14169_14991[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (5))){
var inst_14079 = cljs.core.async.close_BANG_(out);
var state_14136__$1 = state_14136;
var statearr_14171_14993 = state_14136__$1;
(statearr_14171_14993[(2)] = inst_14079);

(statearr_14171_14993[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (14))){
var inst_14101 = (state_14136[(7)]);
var inst_14103 = cljs.core.chunked_seq_QMARK_(inst_14101);
var state_14136__$1 = state_14136;
if(inst_14103){
var statearr_14172_14994 = state_14136__$1;
(statearr_14172_14994[(1)] = (17));

} else {
var statearr_14173_14995 = state_14136__$1;
(statearr_14173_14995[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (16))){
var inst_14120 = (state_14136[(2)]);
var state_14136__$1 = state_14136;
var statearr_14177_14996 = state_14136__$1;
(statearr_14177_14996[(2)] = inst_14120);

(statearr_14177_14996[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14137 === (10))){
var inst_14088 = (state_14136[(8)]);
var inst_14090 = (state_14136[(9)]);
var inst_14095 = cljs.core._nth(inst_14088,inst_14090);
var state_14136__$1 = state_14136;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14136__$1,(13),out,inst_14095);
} else {
if((state_val_14137 === (18))){
var inst_14101 = (state_14136[(7)]);
var inst_14111 = cljs.core.first(inst_14101);
var state_14136__$1 = state_14136;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14136__$1,(20),out,inst_14111);
} else {
if((state_val_14137 === (8))){
var inst_14090 = (state_14136[(9)]);
var inst_14089 = (state_14136[(10)]);
var inst_14092 = (inst_14090 < inst_14089);
var inst_14093 = inst_14092;
var state_14136__$1 = state_14136;
if(cljs.core.truth_(inst_14093)){
var statearr_14178_14997 = state_14136__$1;
(statearr_14178_14997[(1)] = (10));

} else {
var statearr_14179_14998 = state_14136__$1;
(statearr_14179_14998[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__12298__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__12298__auto____0 = (function (){
var statearr_14180 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14180[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__12298__auto__);

(statearr_14180[(1)] = (1));

return statearr_14180;
});
var cljs$core$async$mapcat_STAR__$_state_machine__12298__auto____1 = (function (state_14136){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_14136);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e14181){var ex__12301__auto__ = e14181;
var statearr_14182_14999 = state_14136;
(statearr_14182_14999[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_14136[(4)]))){
var statearr_14183_15000 = state_14136;
(statearr_14183_15000[(1)] = cljs.core.first((state_14136[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15001 = state_14136;
state_14136 = G__15001;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__12298__auto__ = function(state_14136){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__12298__auto____1.call(this,state_14136);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__12298__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__12298__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_14184 = f__12404__auto__();
(statearr_14184[(6)] = c__12403__auto__);

return statearr_14184;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));

return c__12403__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__14186 = arguments.length;
switch (G__14186) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__14189 = arguments.length;
switch (G__14189) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__14196 = arguments.length;
switch (G__14196) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12403__auto___15005 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_14225){
var state_val_14226 = (state_14225[(1)]);
if((state_val_14226 === (7))){
var inst_14220 = (state_14225[(2)]);
var state_14225__$1 = state_14225;
var statearr_14227_15006 = state_14225__$1;
(statearr_14227_15006[(2)] = inst_14220);

(statearr_14227_15006[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14226 === (1))){
var inst_14202 = null;
var state_14225__$1 = (function (){var statearr_14228 = state_14225;
(statearr_14228[(7)] = inst_14202);

return statearr_14228;
})();
var statearr_14229_15007 = state_14225__$1;
(statearr_14229_15007[(2)] = null);

(statearr_14229_15007[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14226 === (4))){
var inst_14205 = (state_14225[(8)]);
var inst_14205__$1 = (state_14225[(2)]);
var inst_14206 = (inst_14205__$1 == null);
var inst_14207 = cljs.core.not(inst_14206);
var state_14225__$1 = (function (){var statearr_14230 = state_14225;
(statearr_14230[(8)] = inst_14205__$1);

return statearr_14230;
})();
if(inst_14207){
var statearr_14231_15008 = state_14225__$1;
(statearr_14231_15008[(1)] = (5));

} else {
var statearr_14232_15009 = state_14225__$1;
(statearr_14232_15009[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14226 === (6))){
var state_14225__$1 = state_14225;
var statearr_14233_15010 = state_14225__$1;
(statearr_14233_15010[(2)] = null);

(statearr_14233_15010[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14226 === (3))){
var inst_14222 = (state_14225[(2)]);
var inst_14223 = cljs.core.async.close_BANG_(out);
var state_14225__$1 = (function (){var statearr_14234 = state_14225;
(statearr_14234[(9)] = inst_14222);

return statearr_14234;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_14225__$1,inst_14223);
} else {
if((state_val_14226 === (2))){
var state_14225__$1 = state_14225;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14225__$1,(4),ch);
} else {
if((state_val_14226 === (11))){
var inst_14205 = (state_14225[(8)]);
var inst_14214 = (state_14225[(2)]);
var inst_14202 = inst_14205;
var state_14225__$1 = (function (){var statearr_14235 = state_14225;
(statearr_14235[(7)] = inst_14202);

(statearr_14235[(10)] = inst_14214);

return statearr_14235;
})();
var statearr_14236_15011 = state_14225__$1;
(statearr_14236_15011[(2)] = null);

(statearr_14236_15011[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14226 === (9))){
var inst_14205 = (state_14225[(8)]);
var state_14225__$1 = state_14225;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14225__$1,(11),out,inst_14205);
} else {
if((state_val_14226 === (5))){
var inst_14202 = (state_14225[(7)]);
var inst_14205 = (state_14225[(8)]);
var inst_14209 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_14205,inst_14202);
var state_14225__$1 = state_14225;
if(inst_14209){
var statearr_14238_15012 = state_14225__$1;
(statearr_14238_15012[(1)] = (8));

} else {
var statearr_14239_15013 = state_14225__$1;
(statearr_14239_15013[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14226 === (10))){
var inst_14217 = (state_14225[(2)]);
var state_14225__$1 = state_14225;
var statearr_14240_15017 = state_14225__$1;
(statearr_14240_15017[(2)] = inst_14217);

(statearr_14240_15017[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14226 === (8))){
var inst_14202 = (state_14225[(7)]);
var tmp14237 = inst_14202;
var inst_14202__$1 = tmp14237;
var state_14225__$1 = (function (){var statearr_14241 = state_14225;
(statearr_14241[(7)] = inst_14202__$1);

return statearr_14241;
})();
var statearr_14243_15018 = state_14225__$1;
(statearr_14243_15018[(2)] = null);

(statearr_14243_15018[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12298__auto__ = null;
var cljs$core$async$state_machine__12298__auto____0 = (function (){
var statearr_14244 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_14244[(0)] = cljs$core$async$state_machine__12298__auto__);

(statearr_14244[(1)] = (1));

return statearr_14244;
});
var cljs$core$async$state_machine__12298__auto____1 = (function (state_14225){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_14225);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e14248){var ex__12301__auto__ = e14248;
var statearr_14249_15019 = state_14225;
(statearr_14249_15019[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_14225[(4)]))){
var statearr_14250_15020 = state_14225;
(statearr_14250_15020[(1)] = cljs.core.first((state_14225[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15021 = state_14225;
state_14225 = G__15021;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$state_machine__12298__auto__ = function(state_14225){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12298__auto____1.call(this,state_14225);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12298__auto____0;
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12298__auto____1;
return cljs$core$async$state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_14251 = f__12404__auto__();
(statearr_14251[(6)] = c__12403__auto___15005);

return statearr_14251;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__14253 = arguments.length;
switch (G__14253) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12403__auto___15025 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_14292){
var state_val_14293 = (state_14292[(1)]);
if((state_val_14293 === (7))){
var inst_14288 = (state_14292[(2)]);
var state_14292__$1 = state_14292;
var statearr_14294_15026 = state_14292__$1;
(statearr_14294_15026[(2)] = inst_14288);

(statearr_14294_15026[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14293 === (1))){
var inst_14255 = (new Array(n));
var inst_14256 = inst_14255;
var inst_14257 = (0);
var state_14292__$1 = (function (){var statearr_14295 = state_14292;
(statearr_14295[(7)] = inst_14256);

(statearr_14295[(8)] = inst_14257);

return statearr_14295;
})();
var statearr_14300_15027 = state_14292__$1;
(statearr_14300_15027[(2)] = null);

(statearr_14300_15027[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14293 === (4))){
var inst_14260 = (state_14292[(9)]);
var inst_14260__$1 = (state_14292[(2)]);
var inst_14261 = (inst_14260__$1 == null);
var inst_14262 = cljs.core.not(inst_14261);
var state_14292__$1 = (function (){var statearr_14302 = state_14292;
(statearr_14302[(9)] = inst_14260__$1);

return statearr_14302;
})();
if(inst_14262){
var statearr_14303_15028 = state_14292__$1;
(statearr_14303_15028[(1)] = (5));

} else {
var statearr_14304_15029 = state_14292__$1;
(statearr_14304_15029[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14293 === (15))){
var inst_14282 = (state_14292[(2)]);
var state_14292__$1 = state_14292;
var statearr_14305_15030 = state_14292__$1;
(statearr_14305_15030[(2)] = inst_14282);

(statearr_14305_15030[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14293 === (13))){
var state_14292__$1 = state_14292;
var statearr_14306_15031 = state_14292__$1;
(statearr_14306_15031[(2)] = null);

(statearr_14306_15031[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14293 === (6))){
var inst_14257 = (state_14292[(8)]);
var inst_14278 = (inst_14257 > (0));
var state_14292__$1 = state_14292;
if(cljs.core.truth_(inst_14278)){
var statearr_14307_15033 = state_14292__$1;
(statearr_14307_15033[(1)] = (12));

} else {
var statearr_14309_15034 = state_14292__$1;
(statearr_14309_15034[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14293 === (3))){
var inst_14290 = (state_14292[(2)]);
var state_14292__$1 = state_14292;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14292__$1,inst_14290);
} else {
if((state_val_14293 === (12))){
var inst_14256 = (state_14292[(7)]);
var inst_14280 = cljs.core.vec(inst_14256);
var state_14292__$1 = state_14292;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14292__$1,(15),out,inst_14280);
} else {
if((state_val_14293 === (2))){
var state_14292__$1 = state_14292;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14292__$1,(4),ch);
} else {
if((state_val_14293 === (11))){
var inst_14272 = (state_14292[(2)]);
var inst_14273 = (new Array(n));
var inst_14256 = inst_14273;
var inst_14257 = (0);
var state_14292__$1 = (function (){var statearr_14314 = state_14292;
(statearr_14314[(10)] = inst_14272);

(statearr_14314[(7)] = inst_14256);

(statearr_14314[(8)] = inst_14257);

return statearr_14314;
})();
var statearr_14315_15038 = state_14292__$1;
(statearr_14315_15038[(2)] = null);

(statearr_14315_15038[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14293 === (9))){
var inst_14256 = (state_14292[(7)]);
var inst_14270 = cljs.core.vec(inst_14256);
var state_14292__$1 = state_14292;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14292__$1,(11),out,inst_14270);
} else {
if((state_val_14293 === (5))){
var inst_14260 = (state_14292[(9)]);
var inst_14265 = (state_14292[(11)]);
var inst_14256 = (state_14292[(7)]);
var inst_14257 = (state_14292[(8)]);
var inst_14264 = (inst_14256[inst_14257] = inst_14260);
var inst_14265__$1 = (inst_14257 + (1));
var inst_14266 = (inst_14265__$1 < n);
var state_14292__$1 = (function (){var statearr_14316 = state_14292;
(statearr_14316[(12)] = inst_14264);

(statearr_14316[(11)] = inst_14265__$1);

return statearr_14316;
})();
if(cljs.core.truth_(inst_14266)){
var statearr_14317_15039 = state_14292__$1;
(statearr_14317_15039[(1)] = (8));

} else {
var statearr_14318_15040 = state_14292__$1;
(statearr_14318_15040[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14293 === (14))){
var inst_14285 = (state_14292[(2)]);
var inst_14286 = cljs.core.async.close_BANG_(out);
var state_14292__$1 = (function (){var statearr_14320 = state_14292;
(statearr_14320[(13)] = inst_14285);

return statearr_14320;
})();
var statearr_14321_15046 = state_14292__$1;
(statearr_14321_15046[(2)] = inst_14286);

(statearr_14321_15046[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14293 === (10))){
var inst_14276 = (state_14292[(2)]);
var state_14292__$1 = state_14292;
var statearr_14322_15047 = state_14292__$1;
(statearr_14322_15047[(2)] = inst_14276);

(statearr_14322_15047[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14293 === (8))){
var inst_14265 = (state_14292[(11)]);
var inst_14256 = (state_14292[(7)]);
var tmp14319 = inst_14256;
var inst_14256__$1 = tmp14319;
var inst_14257 = inst_14265;
var state_14292__$1 = (function (){var statearr_14323 = state_14292;
(statearr_14323[(7)] = inst_14256__$1);

(statearr_14323[(8)] = inst_14257);

return statearr_14323;
})();
var statearr_14324_15048 = state_14292__$1;
(statearr_14324_15048[(2)] = null);

(statearr_14324_15048[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12298__auto__ = null;
var cljs$core$async$state_machine__12298__auto____0 = (function (){
var statearr_14325 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14325[(0)] = cljs$core$async$state_machine__12298__auto__);

(statearr_14325[(1)] = (1));

return statearr_14325;
});
var cljs$core$async$state_machine__12298__auto____1 = (function (state_14292){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_14292);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e14326){var ex__12301__auto__ = e14326;
var statearr_14327_15049 = state_14292;
(statearr_14327_15049[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_14292[(4)]))){
var statearr_14328_15051 = state_14292;
(statearr_14328_15051[(1)] = cljs.core.first((state_14292[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15052 = state_14292;
state_14292 = G__15052;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$state_machine__12298__auto__ = function(state_14292){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12298__auto____1.call(this,state_14292);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12298__auto____0;
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12298__auto____1;
return cljs$core$async$state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_14329 = f__12404__auto__();
(statearr_14329[(6)] = c__12403__auto___15025);

return statearr_14329;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__14331 = arguments.length;
switch (G__14331) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12403__auto___15058 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12404__auto__ = (function (){var switch__12297__auto__ = (function (state_14377){
var state_val_14378 = (state_14377[(1)]);
if((state_val_14378 === (7))){
var inst_14373 = (state_14377[(2)]);
var state_14377__$1 = state_14377;
var statearr_14382_15059 = state_14377__$1;
(statearr_14382_15059[(2)] = inst_14373);

(statearr_14382_15059[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (1))){
var inst_14332 = [];
var inst_14333 = inst_14332;
var inst_14334 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_14377__$1 = (function (){var statearr_14383 = state_14377;
(statearr_14383[(7)] = inst_14333);

(statearr_14383[(8)] = inst_14334);

return statearr_14383;
})();
var statearr_14384_15061 = state_14377__$1;
(statearr_14384_15061[(2)] = null);

(statearr_14384_15061[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (4))){
var inst_14337 = (state_14377[(9)]);
var inst_14337__$1 = (state_14377[(2)]);
var inst_14338 = (inst_14337__$1 == null);
var inst_14339 = cljs.core.not(inst_14338);
var state_14377__$1 = (function (){var statearr_14385 = state_14377;
(statearr_14385[(9)] = inst_14337__$1);

return statearr_14385;
})();
if(inst_14339){
var statearr_14386_15062 = state_14377__$1;
(statearr_14386_15062[(1)] = (5));

} else {
var statearr_14387_15063 = state_14377__$1;
(statearr_14387_15063[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (15))){
var inst_14333 = (state_14377[(7)]);
var inst_14365 = cljs.core.vec(inst_14333);
var state_14377__$1 = state_14377;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14377__$1,(18),out,inst_14365);
} else {
if((state_val_14378 === (13))){
var inst_14360 = (state_14377[(2)]);
var state_14377__$1 = state_14377;
var statearr_14388_15064 = state_14377__$1;
(statearr_14388_15064[(2)] = inst_14360);

(statearr_14388_15064[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (6))){
var inst_14333 = (state_14377[(7)]);
var inst_14362 = inst_14333.length;
var inst_14363 = (inst_14362 > (0));
var state_14377__$1 = state_14377;
if(cljs.core.truth_(inst_14363)){
var statearr_14389_15065 = state_14377__$1;
(statearr_14389_15065[(1)] = (15));

} else {
var statearr_14390_15066 = state_14377__$1;
(statearr_14390_15066[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (17))){
var inst_14370 = (state_14377[(2)]);
var inst_14371 = cljs.core.async.close_BANG_(out);
var state_14377__$1 = (function (){var statearr_14391 = state_14377;
(statearr_14391[(10)] = inst_14370);

return statearr_14391;
})();
var statearr_14392_15068 = state_14377__$1;
(statearr_14392_15068[(2)] = inst_14371);

(statearr_14392_15068[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (3))){
var inst_14375 = (state_14377[(2)]);
var state_14377__$1 = state_14377;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14377__$1,inst_14375);
} else {
if((state_val_14378 === (12))){
var inst_14333 = (state_14377[(7)]);
var inst_14353 = cljs.core.vec(inst_14333);
var state_14377__$1 = state_14377;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14377__$1,(14),out,inst_14353);
} else {
if((state_val_14378 === (2))){
var state_14377__$1 = state_14377;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14377__$1,(4),ch);
} else {
if((state_val_14378 === (11))){
var inst_14333 = (state_14377[(7)]);
var inst_14337 = (state_14377[(9)]);
var inst_14341 = (state_14377[(11)]);
var inst_14349 = inst_14333.push(inst_14337);
var tmp14394 = inst_14333;
var inst_14333__$1 = tmp14394;
var inst_14334 = inst_14341;
var state_14377__$1 = (function (){var statearr_14395 = state_14377;
(statearr_14395[(7)] = inst_14333__$1);

(statearr_14395[(12)] = inst_14349);

(statearr_14395[(8)] = inst_14334);

return statearr_14395;
})();
var statearr_14396_15069 = state_14377__$1;
(statearr_14396_15069[(2)] = null);

(statearr_14396_15069[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (9))){
var inst_14334 = (state_14377[(8)]);
var inst_14345 = cljs.core.keyword_identical_QMARK_(inst_14334,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_14377__$1 = state_14377;
var statearr_14397_15070 = state_14377__$1;
(statearr_14397_15070[(2)] = inst_14345);

(statearr_14397_15070[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (5))){
var inst_14342 = (state_14377[(13)]);
var inst_14337 = (state_14377[(9)]);
var inst_14334 = (state_14377[(8)]);
var inst_14341 = (state_14377[(11)]);
var inst_14341__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_14337) : f.call(null, inst_14337));
var inst_14342__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_14341__$1,inst_14334);
var state_14377__$1 = (function (){var statearr_14402 = state_14377;
(statearr_14402[(13)] = inst_14342__$1);

(statearr_14402[(11)] = inst_14341__$1);

return statearr_14402;
})();
if(inst_14342__$1){
var statearr_14403_15071 = state_14377__$1;
(statearr_14403_15071[(1)] = (8));

} else {
var statearr_14404_15072 = state_14377__$1;
(statearr_14404_15072[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (14))){
var inst_14337 = (state_14377[(9)]);
var inst_14341 = (state_14377[(11)]);
var inst_14355 = (state_14377[(2)]);
var inst_14356 = [];
var inst_14357 = inst_14356.push(inst_14337);
var inst_14333 = inst_14356;
var inst_14334 = inst_14341;
var state_14377__$1 = (function (){var statearr_14406 = state_14377;
(statearr_14406[(7)] = inst_14333);

(statearr_14406[(14)] = inst_14355);

(statearr_14406[(15)] = inst_14357);

(statearr_14406[(8)] = inst_14334);

return statearr_14406;
})();
var statearr_14407_15073 = state_14377__$1;
(statearr_14407_15073[(2)] = null);

(statearr_14407_15073[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (16))){
var state_14377__$1 = state_14377;
var statearr_14408_15074 = state_14377__$1;
(statearr_14408_15074[(2)] = null);

(statearr_14408_15074[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (10))){
var inst_14347 = (state_14377[(2)]);
var state_14377__$1 = state_14377;
if(cljs.core.truth_(inst_14347)){
var statearr_14410_15075 = state_14377__$1;
(statearr_14410_15075[(1)] = (11));

} else {
var statearr_14411_15076 = state_14377__$1;
(statearr_14411_15076[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (18))){
var inst_14367 = (state_14377[(2)]);
var state_14377__$1 = state_14377;
var statearr_14412_15077 = state_14377__$1;
(statearr_14412_15077[(2)] = inst_14367);

(statearr_14412_15077[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14378 === (8))){
var inst_14342 = (state_14377[(13)]);
var state_14377__$1 = state_14377;
var statearr_14413_15078 = state_14377__$1;
(statearr_14413_15078[(2)] = inst_14342);

(statearr_14413_15078[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12298__auto__ = null;
var cljs$core$async$state_machine__12298__auto____0 = (function (){
var statearr_14415 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14415[(0)] = cljs$core$async$state_machine__12298__auto__);

(statearr_14415[(1)] = (1));

return statearr_14415;
});
var cljs$core$async$state_machine__12298__auto____1 = (function (state_14377){
while(true){
var ret_value__12299__auto__ = (function (){try{while(true){
var result__12300__auto__ = switch__12297__auto__(state_14377);
if(cljs.core.keyword_identical_QMARK_(result__12300__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12300__auto__;
}
break;
}
}catch (e14419){var ex__12301__auto__ = e14419;
var statearr_14420_15079 = state_14377;
(statearr_14420_15079[(2)] = ex__12301__auto__);


if(cljs.core.seq((state_14377[(4)]))){
var statearr_14421_15080 = state_14377;
(statearr_14421_15080[(1)] = cljs.core.first((state_14377[(4)])));

} else {
throw ex__12301__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__12299__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15081 = state_14377;
state_14377 = G__15081;
continue;
} else {
return ret_value__12299__auto__;
}
break;
}
});
cljs$core$async$state_machine__12298__auto__ = function(state_14377){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12298__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12298__auto____1.call(this,state_14377);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12298__auto____0;
cljs$core$async$state_machine__12298__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12298__auto____1;
return cljs$core$async$state_machine__12298__auto__;
})()
})();
var state__12405__auto__ = (function (){var statearr_14422 = f__12404__auto__();
(statearr_14422[(6)] = c__12403__auto___15058);

return statearr_14422;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12405__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
