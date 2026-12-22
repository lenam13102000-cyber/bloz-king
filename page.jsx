'use client';
import {useState} from 'react'; import {createClient} from '../../lib/supabase-browser';
export default function Login(){const [email,S]=useState(''),[password,P]=useState(''),[msg,M]=useState(''); const supabase=createClient();
async function go(signup){M('Đang xử lý...');const r=signup?await supabase.auth.signUp({email,password}):await supabase.auth.signInWithPassword({email,password});M(r.error?.message || (signup?'Đã gửi yêu cầu đăng ký. Kiểm tra email nếu Supabase yêu cầu xác nhận.':'Đăng nhập thành công.'));}
return <main><h1>BLOX KING</h1><div className="panel"><h2>Đăng nhập / Đăng ký</h2><input placeholder="Email" value={email} onChange={e=>S(e.target.value)}/><input type="password" placeholder="Mật khẩu" value={password} onChange={e=>P(e.target.value)}/><button onClick={()=>go(false)}>Đăng nhập</button> <button onClick={()=>go(true)}>Tạo tài khoản</button><p>{msg}</p><a href="/">Về trang chủ</a></div></main>}
