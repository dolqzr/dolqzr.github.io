/* rad.js - đặt cạnh index.html, thêm trước </body>:  <script src="rad.js"></script> */
(()=>{
const R=String.raw, BT={"In ra màn hình":{"H":{"task":"Dùng vòng lặp in tam giác 4 dòng, dòng i có i dấu * (không có dấu cách).","check":"assert [d.rstrip() for d in _out.strip().split(\"\\n\")]==[\"*\",\"**\",\"***\",\"****\"]","sol":"for i in range(1,5):\n    print(\"*\"*i)"},"X":{"task":"Viết hàm kim_tu_thap(n) TRẢ VỀ chuỗi kim tự tháp n tầng, tầng i có 2i-1 dấu *, căn giữa bằng dấu cách bên trái, các tầng cách nhau bởi \\n.","check":"assert kim_tu_thap(3)==\"  *\\n ***\\n*****\" and kim_tu_thap(1)==\"*\"","sol":"def kim_tu_thap(n):\n    return \"\\n\".join(\" \"*(n-i)+\"*\"*(2*i-1) for i in range(1,n+1))"}},"Biến và kiểu dữ liệu":{"H":{"task":"Viết hàm hoan_doi(a, b) trả về tuple (b, a).","check":"assert hoan_doi(1,2)==(2,1) and hoan_doi(\"x\",None)==(None,\"x\")","sol":"def hoan_doi(a, b):\n    return b, a"},"X":{"task":"Viết hàm kieu(s): nhận chuỗi, trả \"int\", \"float\" hoặc \"str\" tùy chuỗi biểu diễn gì.","check":"assert [kieu(x) for x in [\"12\",\"-3\",\"2.5\",\"abc\",\"\"]]==[\"int\",\"int\",\"float\",\"str\",\"str\"]","sol":"def kieu(s):\n    for ham, ten in ((int,\"int\"),(float,\"float\")):\n        try:\n            ham(s)\n            return ten\n        except ValueError:\n            pass\n    return \"str\""}},"Toán tử":{"H":{"task":"Viết hàm doi_gio(giay) trả về chuỗi dạng HH:MM:SS.","check":"assert doi_gio(3725)==\"01:02:05\" and doi_gio(0)==\"00:00:00\"","sol":"def doi_gio(giay):\n    return f\"{giay//3600:02d}:{giay%3600//60:02d}:{giay%60:02d}\""},"X":{"task":"Viết hàm nhuan(y) trả True nếu y là năm nhuận, chỉ dùng MỘT dòng return.","check":"assert [nhuan(y) for y in (2000,1900,2024,2025)]==[True,False,True,False]","sol":"def nhuan(y):\n    return y % 400 == 0 or (y % 4 == 0 and y % 100 != 0)"}},"Chuỗi (str)":{"H":{"task":"Viết hàm doi_xung(s) kiểm tra chuỗi đối xứng, bỏ qua hoa thường và dấu cách.","check":"assert doi_xung(\"Race car\") and not doi_xung(\"python\")","sol":"def doi_xung(s):\n    t = s.lower().replace(\" \",\"\")\n    return t == t[::-1]"},"X":{"task":"Viết hàm nen(s) nén chuỗi theo kiểu RLE: \"aaabcc\" thành \"a3b1c2\".","check":"assert nen(\"aaabcc\")==\"a3b1c2\" and nen(\"\")==\"\" and nen(\"z\"*12)==\"z12\"","sol":"def nen(s):\n    kq, i = \"\", 0\n    while i < len(s):\n        j = i\n        while j < len(s) and s[j] == s[i]:\n            j += 1\n        kq += s[i] + str(j-i)\n        i = j\n    return kq"}},"Nhập dữ liệu":{"H":{"task":"Viết hàm tong_chuoi(s): s là các số cách nhau bằng dấu cách, trả tổng.","check":"assert tong_chuoi(\"1 2 3\")==6 and tong_chuoi(\"  -4   10 \")==6 and tong_chuoi(\"\")==0","sol":"def tong_chuoi(s):\n    return sum(int(x) for x in s.split())"},"X":{"task":"Viết hàm doc_ma_tran(s): các hàng cách nhau bởi \";\", số trong hàng cách nhau bởi \",\". Trả list các list số nguyên.","check":"assert doc_ma_tran(\"1,2;3,4\")==[[1,2],[3,4]] and doc_ma_tran(\"5\")==[[5]]","sol":"def doc_ma_tran(s):\n    return [[int(x) for x in h.split(\",\")] for h in s.split(\";\")]"}},"Điều kiện if":{"H":{"task":"Viết hàm xep_loai(d): >=8 \"Giỏi\", >=6.5 \"Khá\", >=5 \"TB\", còn lại \"Yếu\"; ngoài 0..10 trả \"Lỗi\".","check":"assert [xep_loai(x) for x in (9,8,7,5,2,11,-1)]==[\"Giỏi\",\"Giỏi\",\"Khá\",\"TB\",\"Yếu\",\"Lỗi\",\"Lỗi\"]","sol":"def xep_loai(d):\n    if d < 0 or d > 10: return \"Lỗi\"\n    if d >= 8: return \"Giỏi\"\n    if d >= 6.5: return \"Khá\"\n    return \"TB\" if d >= 5 else \"Yếu\""},"X":{"task":"Viết hàm tam_giac(a,b,c): trả \"không\", \"đều\", \"cân\", \"vuông\" hoặc \"thường\" (số nguyên).","check":"assert [tam_giac(*t) for t in [(1,2,3),(2,2,2),(2,2,3),(3,4,5),(4,5,6)]]==[\"không\",\"đều\",\"cân\",\"vuông\",\"thường\"]","sol":"def tam_giac(a,b,c):\n    x,y,z = sorted((a,b,c))\n    if x+y <= z: return \"không\"\n    if x == z: return \"đều\"\n    if x == y or y == z: return \"cân\"\n    return \"vuông\" if x*x+y*y == z*z else \"thường\""}},"Vòng lặp for":{"H":{"task":"Viết hàm uoc(n) trả list các ước dương của n theo thứ tự tăng.","check":"assert uoc(12)==[1,2,3,4,6,12] and uoc(1)==[1]","sol":"def uoc(n):\n    return [i for i in range(1,n+1) if n % i == 0]"},"X":{"task":"Viết hàm hoan_hao(gioi_han) trả list số hoàn hảo nhỏ hơn gioi_han, đủ nhanh với 10000.","check":"assert hoan_hao(10000)==[6,28,496,8128]","sol":"def hoan_hao(gioi_han):\n    kq = []\n    for n in range(2, gioi_han):\n        s = 1\n        for i in range(2, int(n**0.5)+1):\n            if n % i == 0:\n                s += i + (n//i if i != n//i else 0)\n        if s == n: kq.append(n)\n    return kq"}},"Vòng lặp while":{"H":{"task":"Viết hàm ucln(a, b) theo thuật toán Euclid, không dùng math.","check":"assert ucln(12,18)==6 and ucln(7,13)==1 and ucln(5,0)==5","sol":"def ucln(a, b):\n    while b:\n        a, b = b, a % b\n    return a"},"X":{"task":"Viết hàm collatz(N): tìm số trong 1..N-1 sinh dãy Collatz dài nhất (chẵn: n/2, lẻ: 3n+1).","check":"assert collatz(10)==9 and collatz(100000)==77031","sol":"def collatz(N):\n    nho = {1: 1}\n    tot = 1\n    for s in range(2, N):\n        n, duong = s, []\n        while n not in nho:\n            duong.append(n)\n            n = n//2 if n % 2 == 0 else 3*n+1\n        d = nho[n]\n        for x in reversed(duong):\n            d += 1\n            nho[x] = d\n        if nho[s] > nho[tot]: tot = s\n    return tot"}},"Cài đặt và chạy Python trên máy":{"H":{"task":"Viết hàm du_moi(phien_ban) nhận chuỗi như \"3.12.1\", trả True nếu từ 3.10 trở lên.","check":"assert du_moi(\"3.12.1\") and du_moi(\"3.10.0\") and not du_moi(\"3.9.7\")","sol":"def du_moi(phien_ban):\n    return tuple(int(x) for x in phien_ban.split(\".\")[:2]) >= (3,10)"},"X":{"task":"Viết hàm sap_phien_ban(ds) sắp xếp các chuỗi phiên bản từ cũ đến mới.","check":"assert sap_phien_ban([\"1.10\",\"1.9\",\"1.9.1\",\"0.5\"])==[\"0.5\",\"1.9\",\"1.9.1\",\"1.10\"]","sol":"def sap_phien_ban(ds):\n    return sorted(ds, key=lambda v: [int(x) for x in v.split(\".\")])"}},"Ép kiểu và giá trị đúng sai":{"H":{"task":"Viết hàm loc_that(ds) trả list chỉ gồm các phần tử được coi là True.","check":"assert loc_that([0,1,\"\",[],\"a\",None,{}])==[1,\"a\"]","sol":"def loc_that(ds):\n    return [x for x in ds if x]"},"X":{"task":"Viết hàm doi_so(s): đổi chuỗi có dấu phẩy ngăn nghìn như \"1,234.5\" sang float; sai thì trả None.","check":"assert doi_so(\"1,234.5\")==1234.5 and doi_so(\" 7 \")==7.0 and doi_so(\"abc\") is None and doi_so(\"\") is None","sol":"def doi_so(s):\n    try:\n        return float(s.replace(\",\",\"\"))\n    except ValueError:\n        return None"}},"Định dạng chuỗi nâng cao":{"H":{"task":"Viết hàm tien(n) trả chuỗi như \"1.234.567 đ\" (dấu chấm ngăn nghìn).","check":"assert tien(1234567)==\"1.234.567 đ\" and tien(5)==\"5 đ\"","sol":"def tien(n):\n    return f\"{n:,}\".replace(\",\",\".\")+\" đ\""},"X":{"task":"Viết hàm bang(ds) với ds là list (tên, điểm): mỗi dòng tên rộng 10 căn trái, điểm rộng 5 căn phải 1 chữ số lẻ, nối bằng \\n, sắp theo điểm giảm dần.","check":"assert bang([(\"An\",8),(\"Binh\",9.25)])==\"Binh        9.2\\nAn          8.0\"","sol":"def bang(ds):\n    return \"\\n\".join(f\"{t:<10}{d:>5.1f}\" for t,d in sorted(ds, key=lambda p:-p[1]))"}},"Dự án chương 1: Máy tính":{"H":{"task":"Viết hàm tinh_chuoi(s) tính chuỗi dạng \"12 + 3\" với + - * /; chia cho 0 trả None.","check":"assert tinh_chuoi(\"12 + 3\")==15 and tinh_chuoi(\"7 * 6\")==42 and tinh_chuoi(\"1 / 0\") is None and tinh_chuoi(\"9 - 10\")==-1","sol":"def tinh_chuoi(s):\n    a, op, b = s.split()\n    a, b = float(a), float(b)\n    if op == \"+\": return a+b\n    if op == \"-\": return a-b\n    if op == \"*\": return a*b\n    return a/b if b else None"},"X":{"task":"Viết hàm bieu_thuc(s) tính biểu thức có + - * / và ngoặc, đúng thứ tự ưu tiên. Không dùng eval.","check":"assert bieu_thuc(\"2+3*4\")==14 and bieu_thuc(\"(2+3)*4\")==20 and bieu_thuc(\"10/4-1\")==1.5 and bieu_thuc(\"2*(3+(4-1))*2\")==24","sol":"import re\ndef bieu_thuc(s):\n    t = re.findall(r\"\\d+\\.?\\d*|[-+*/()]\", s)\n    def tong():\n        v = tich()\n        while t and t[0] in \"+-\":\n            v = v + tich() if t.pop(0) == \"+\" else v - tich()\n        return v\n    def tich():\n        v = don()\n        while t and t[0] in \"*/\":\n            v = v * don() if t.pop(0) == \"*\" else v / don()\n        return v\n    def don():\n        x = t.pop(0)\n        if x == \"(\":\n            v = tong()\n            t.pop(0)\n            return v\n        if x == \"-\": return -don()\n        return float(x)\n    return tong()"}},"List":{"H":{"task":"Viết hàm xoay(ds, k) xoay list sang phải k vị trí, trả list mới.","check":"assert xoay([1,2,3,4,5],2)==[4,5,1,2,3] and xoay([],3)==[] and xoay([1,2],5)==[2,1]","sol":"def xoay(ds, k):\n    if not ds: return []\n    k %= len(ds)\n    return ds[len(ds)-k:] + ds[:len(ds)-k]"},"X":{"task":"Viết hàm doan_lon_nhat(ds) trả tổng lớn nhất của một đoạn liên tiếp (ít nhất 1 phần tử), chạy O(n).","check":"assert doan_lon_nhat([-2,1,-3,4,-1,2,1,-5,4])==6 and doan_lon_nhat([-3,-1,-2])==-1 and doan_lon_nhat([1]*200000)==200000","sol":"def doan_lon_nhat(ds):\n    tot = cur = ds[0]\n    for x in ds[1:]:\n        cur = max(x, cur+x)\n        tot = max(tot, cur)\n    return tot"}},"Tuple và Set":{"H":{"task":"Viết hàm chung(a, b) trả list đã sắp xếp các phần tử có trong cả hai list.","check":"assert chung([3,1,2,2],[2,3,4])==[2,3] and chung([1],[2])==[]","sol":"def chung(a, b):\n    return sorted(set(a) & set(b))"},"X":{"task":"Viết hàm dai_nhat(ds) trả độ dài dãy số nguyên liên tiếp dài nhất (không cần đứng cạnh nhau), O(n).","check":"assert dai_nhat([100,4,200,1,3,2])==4 and dai_nhat([])==0 and dai_nhat(list(range(100000,0,-1)))==100000","sol":"def dai_nhat(ds):\n    s, tot = set(ds), 0\n    for x in s:\n        if x-1 not in s:\n            y = x\n            while y+1 in s: y += 1\n            tot = max(tot, y-x+1)\n    return tot"}},"Dictionary":{"H":{"task":"Viết hàm dao(d) đổi vai trò khóa và giá trị; giá trị trùng thì gom các khóa vào list.","check":"assert dao({\"a\":1,\"b\":2,\"c\":1})=={1:[\"a\",\"c\"],2:[\"b\"]}","sol":"def dao(d):\n    kq = {}\n    for k,v in d.items():\n        kq.setdefault(v, []).append(k)\n    return kq"},"X":{"task":"Viết hàm nhom_dao_chu(ds) nhóm các từ là đảo chữ của nhau; mỗi nhóm đã sắp xếp, các nhóm sắp theo từ đầu.","check":"assert nhom_dao_chu([\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"])==[[\"ate\",\"eat\",\"tea\"],[\"bat\"],[\"nat\",\"tan\"]]","sol":"def nhom_dao_chu(ds):\n    g = {}\n    for t in ds:\n        g.setdefault(\"\".join(sorted(t)), []).append(t)\n    return sorted(sorted(v) for v in g.values())"}},"Hàm":{"H":{"task":"Viết hàm to_hop(n, k) tính số tổ hợp chập k của n, không dùng math.","check":"assert to_hop(5,2)==10 and to_hop(10,0)==1 and to_hop(50,25)==126410606437752 and to_hop(3,5)==0","sol":"def to_hop(n, k):\n    if k > n: return 0\n    r = 1\n    for i in range(1, k+1):\n        r = r*(n-k+i)//i\n    return r"},"X":{"task":"Viết hàm hop(*ham) trả về hàm hợp: hop(f,g)(x) = f(g(x)); hop() trả nguyên x.","check":"assert hop(lambda x:x+1, lambda x:x*2)(5)==11 and hop()(7)==7 and hop(str, abs, lambda x:x-10)(3)==\"7\"","sol":"def hop(*ham):\n    def chay(x):\n        for f in reversed(ham):\n            x = f(x)\n        return x\n    return chay"}},"Xử lý lỗi try/except":{"H":{"task":"Viết hàm tong_an_toan(ds) cộng các phần tử đổi được sang số, bỏ qua phần còn lại.","check":"assert tong_an_toan([\"1\",\"a\",None,2.5,\"3\"])==6.5","sol":"def tong_an_toan(ds):\n    s = 0\n    for x in ds:\n        try:\n            s += float(x)\n        except (ValueError, TypeError):\n            pass\n    return s"},"X":{"task":"Viết hàm thu_lai(ham, n): gọi ham() tối đa n lần, trả kết quả lần đầu thành công; nếu đều lỗi thì ném lại lỗi cuối.","check":"d=iter([0,0,5]); assert thu_lai(lambda: 10/next(d), 3)==2\ntry: thu_lai(lambda: 1/0, 2); raise SystemError\nexcept ZeroDivisionError: pass","sol":"def thu_lai(ham, n):\n    for i in range(n):\n        try:\n            return ham()\n        except Exception:\n            if i == n-1: raise"}},"Đọc ghi file":{"H":{"task":"Viết hàm dong_dai_nhat(ten_file) trả dòng dài nhất (bỏ ký tự xuống dòng).","check":"open(\"t.txt\",\"w\").write(\"a\\nabcd\\nab\\n\"); assert dong_dai_nhat(\"t.txt\")==\"abcd\"","sol":"def dong_dai_nhat(ten_file):\n    with open(ten_file) as f:\n        return max(f.read().splitlines(), key=len)"},"X":{"task":"Viết hàm gop(ds_file, ra): gộp các file số (mỗi dòng 1 số) thành file ra đã sắp tăng, không trùng.","check":"open(\"a1\",\"w\").write(\"3\\n1\\n\"); open(\"a2\",\"w\").write(\"2\\n3\\n\\n\"); gop([\"a1\",\"a2\"],\"r\"); assert open(\"r\").read().split()==[\"1\",\"2\",\"3\"]","sol":"def gop(ds_file, ra):\n    s = set()\n    for p in ds_file:\n        with open(p) as f:\n            s.update(int(x) for x in f.read().split())\n    with open(ra,\"w\") as f:\n        f.write(\"\\n\".join(map(str, sorted(s))))"}},"Module và thư viện":{"H":{"task":"Viết hàm khoang_cach_ngay(a, b) nhận chuỗi \"YYYY-MM-DD\", trả số ngày (không âm).","check":"assert khoang_cach_ngay(\"2027-01-01\",\"2027-03-01\")==59 and khoang_cach_ngay(\"2027-03-01\",\"2027-01-01\")==59","sol":"from datetime import date\ndef khoang_cach_ngay(a, b):\n    return abs((date.fromisoformat(b)-date.fromisoformat(a)).days)"},"X":{"task":"Viết hàm mo_phong(seed, n) dùng random.Random(seed) gieo 2 xúc xắc n lần, trả tổng xuất hiện nhiều nhất (hòa thì lấy nhỏ nhất). Mỗi lần: a=r.randint(1,6), b=r.randint(1,6).","check":"import random\nr=random.Random(1); c=[0]*13\nfor _ in range(5000): c[r.randint(1,6)+r.randint(1,6)]+=1\nassert mo_phong(1,5000)==c.index(max(c))","sol":"import random\nfrom collections import Counter\ndef mo_phong(seed, n):\n    r = random.Random(seed)\n    c = Counter(r.randint(1,6)+r.randint(1,6) for _ in range(n))\n    return min(c, key=lambda k:(-c[k], k))"}},"*args và **kwargs":{"H":{"task":"Viết thong_ke(*so) trả dict {\"min\",\"max\",\"tb\"}; không có số thì trả {}.","check":"assert thong_ke(1,2,6)=={\"min\":1,\"max\":6,\"tb\":3} and thong_ke()=={}","sol":"def thong_ke(*so):\n    return {\"min\":min(so),\"max\":max(so),\"tb\":sum(so)/len(so)} if so else {}"},"X":{"task":"Viết the(ten, *con, **tt) tạo HTML: the(\"a\",\"x\",href=\"u\") thành '<a href=\"u\">x<\/a>'. Thuộc tính class_ đổi thành class.","check":"assert the(\"a\",\"x\",href=\"u\")=='<a href=\"u\">x<\/a>' and the(\"p\",\"a\",\"b\",class_=\"c\")=='<p class=\"c\">ab<\/p>' and the(\"br\")==\"<br><\/br>\"","sol":"def the(ten, *con, **tt):\n    a = \"\".join(f' {k.rstrip(\"_\")}=\"{v}\"' for k,v in tt.items())\n    return f\"<{ten}{a}>{''.join(con)}<\/{ten}>\""}},"Phạm vi biến và closure":{"H":{"task":"Viết tich_luy() trả hàm them(x); mỗi lần gọi trả tổng tất cả x đã truyền.","check":"f=tich_luy(); g=tich_luy(); assert (f(1),f(5),g(2),f(0))==(1,6,2,6)","sol":"def tich_luy():\n    s = 0\n    def them(x):\n        nonlocal s\n        s += x\n        return s\n    return them"},"X":{"task":"Viết nho(ham) trả hàm có ghi nhớ kết quả theo đối số, không dùng functools.","check":"d=[]\nf=nho(lambda a,b: d.append(1) or a+b); assert f(1,2)==3 and f(1,2)==3 and f(2,2)==4 and len(d)==2","sol":"def nho(ham):\n    bo = {}\n    def goi(*a):\n        if a not in bo: bo[a] = ham(*a)\n        return bo[a]\n    return goi"}},"zip, enumerate, any, all":{"H":{"task":"Viết chuyen_vi(m) chuyển vị ma trận (list các list).","check":"assert chuyen_vi([[1,2,3],[4,5,6]])==[[1,4],[2,5],[3,6]]","sol":"def chuyen_vi(m):\n    return [list(c) for c in zip(*m)]"},"X":{"task":"Viết sudoku_ok(b) kiểm tra bảng 9x9 đã điền đủ có hợp lệ (hàng, cột, ô 3x3).","check":"g=[[(3*(i%3)+i//3+j)%9+1 for j in range(9)] for i in range(9)]; assert sudoku_ok(g)\ng[0][0],g[0][1]=g[0][1],g[0][0]; assert not sudoku_ok(g)","sol":"def sudoku_ok(b):\n    cot = zip(*b)\n    o = ([b[r+i][c+j] for i in range(3) for j in range(3)] for r in (0,3,6) for c in (0,3,6))\n    return all(set(x) == set(range(1,10)) for nhom in (b, cot, o) for x in nhom)"}},"match - case":{"H":{"task":"Viết lenh(s) dùng match: \"di N\" trả (\"di\", N), \"quay trai\"/\"quay phai\" trả (\"quay\", hướng), \"thoat\" trả (\"thoat\",), khác trả None.","check":"assert lenh(\"di 5\")==(\"di\",5) and lenh(\"quay trai\")==(\"quay\",\"trai\") and lenh(\"thoat\")==(\"thoat\",) and lenh(\"bay\") is None","sol":"def lenh(s):\n    match s.split():\n        case [\"di\", n]: return (\"di\", int(n))\n        case [\"quay\", (\"trai\"|\"phai\") as h]: return (\"quay\", h)\n        case [\"thoat\"]: return (\"thoat\",)\n    return None"},"X":{"task":"Viết tinh_cay(n): n là số hoặc tuple (phép, trái, phải) lồng nhau với phép \"+\",\"-\",\"*\". Dùng match.","check":"assert tinh_cay((\"+\",1,(\"*\",2,(\"-\",10,4))))==13 and tinh_cay(7)==7","sol":"def tinh_cay(n):\n    match n:\n        case (\"+\", a, b): return tinh_cay(a)+tinh_cay(b)\n        case (\"-\", a, b): return tinh_cay(a)-tinh_cay(b)\n        case (\"*\", a, b): return tinh_cay(a)*tinh_cay(b)\n        case _: return n"}},"Dự án chương 2: Sổ điểm":{"H":{"task":"Viết xep_hang(so) với so = {tên: [điểm]}, trả list (hạng, tên, tb làm tròn 2 số) theo tb giảm dần.","check":"assert xep_hang({\"a\":[5,5],\"b\":[9,8],\"c\":[7]})==[(1,\"b\",8.5),(2,\"c\",7.0),(3,\"a\",5.0)]","sol":"def xep_hang(so):\n    ds = sorted(((round(sum(v)/len(v),2), t) for t,v in so.items()), reverse=True)\n    return [(i, t, d) for i,(d,t) in enumerate(ds, 1)]"},"X":{"task":"Như trên nhưng viết hang_dong_hang(tb) với tb = {tên: điểm}: người bằng điểm cùng hạng, hạng sau nhảy cách (1,1,3). Trả dict tên: hạng.","check":"assert hang_dong_hang({\"a\":9,\"b\":9,\"c\":8,\"d\":8,\"e\":1})=={\"a\":1,\"b\":1,\"c\":3,\"d\":3,\"e\":5}","sol":"def hang_dong_hang(tb):\n    ds = sorted(tb.values(), reverse=True)\n    return {t: ds.index(d)+1 for t,d in tb.items()}"}},"Comprehension và lambda":{"H":{"task":"Viết phang(ds) làm phẳng list 2 chiều bằng comprehension.","check":"assert phang([[1,2],[],[3]])==[1,2,3]","sol":"def phang(ds):\n    return [x for h in ds for x in h]"},"X":{"task":"Viết nguyen_to(n) trả list số nguyên tố <= n bằng sàng Eratosthenes; n=200000 phải chạy nhanh.","check":"assert nguyen_to(30)==[2,3,5,7,11,13,17,19,23,29] and len(nguyen_to(200000))==17984 and nguyen_to(1)==[]","sol":"def nguyen_to(n):\n    s = [True]*(n+1)\n    for i in range(2, int(n**0.5)+1):\n        if s[i]:\n            s[i*i::i] = [False]*len(range(i*i, n+1, i))\n    return [i for i in range(2, n+1) if s[i]]"}},"Lập trình hướng đối tượng":{"H":{"task":"Viết class NganXep có push(x), pop(), peek(), __len__; pop/peek khi rỗng trả None.","check":"s=NganXep(); assert s.pop() is None; s.push(1); s.push(2); assert s.peek()==2 and len(s)==2 and s.pop()==2 and len(s)==1","sol":"class NganXep:\n    def __init__(self): self.a = []\n    def push(self, x): self.a.append(x)\n    def pop(self): return self.a.pop() if self.a else None\n    def peek(self): return self.a[-1] if self.a else None\n    def __len__(self): return len(self.a)"},"X":{"task":"Viết class LRU(cap) có get(k) (không có trả -1) và put(k,v); đầy thì bỏ khóa lâu không dùng nhất.","check":"c=LRU(2); c.put(1,1); c.put(2,2); assert c.get(1)==1; c.put(3,3); assert c.get(2)==-1 and c.get(3)==3; c.put(1,9); c.put(4,4); assert c.get(1)==9 and c.get(3)==-1","sol":"from collections import OrderedDict\nclass LRU:\n    def __init__(self, cap):\n        self.cap, self.d = cap, OrderedDict()\n    def get(self, k):\n        if k not in self.d: return -1\n        self.d.move_to_end(k)\n        return self.d[k]\n    def put(self, k, v):\n        self.d[k] = v\n        self.d.move_to_end(k)\n        if len(self.d) > self.cap:\n            self.d.popitem(last=False)"}},"Kế thừa và đa hình":{"H":{"task":"Viết lớp Hinh, HCN(a,b), Tron(r) (pi=3.14) có dt(); hàm tong_dt(ds).","check":"assert tong_dt([HCN(2,3),Tron(1)])==9.14 and issubclass(HCN,Hinh) and issubclass(Tron,Hinh)","sol":"class Hinh:\n    def dt(self): return 0\nclass HCN(Hinh):\n    def __init__(self,a,b): self.a,self.b = a,b\n    def dt(self): return self.a*self.b\nclass Tron(Hinh):\n    def __init__(self,r): self.r = r\n    def dt(self): return 3.14*self.r**2\ndef tong_dt(ds):\n    return sum(h.dt() for h in ds)"},"X":{"task":"Viết NV(ten, luong) có thu_nhap() trả luong; QuanLy(NV) thêm list nv, thu_nhap = lương + 10% tổng thu nhập cấp dưới; dùng super().","check":"a=NV(\"a\",100); b=QuanLy(\"b\",200,[a]); c=QuanLy(\"c\",300,[b,a]); assert b.thu_nhap()==210 and c.thu_nhap()==331","sol":"class NV:\n    def __init__(self, ten, luong):\n        self.ten, self.luong = ten, luong\n    def thu_nhap(self): return self.luong\nclass QuanLy(NV):\n    def __init__(self, ten, luong, nv):\n        super().__init__(ten, luong)\n        self.nv = nv\n    def thu_nhap(self):\n        return super().thu_nhap() + sum(x.thu_nhap() for x in self.nv)/10"}},"Generator và decorator":{"H":{"task":"Viết generator fib() sinh vô hạn dãy Fibonacci 0,1,1,2,...","check":"from itertools import islice\nassert list(islice(fib(),7))==[0,1,1,2,3,5,8]","sol":"def fib():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a+b"},"X":{"task":"Viết decorator lap(n) để hàm được gọi n lần và trả list n kết quả, giữ nguyên __name__.","check":"@lap(3)\ndef _f(x): return x*2\nassert _f(4)==[8,8,8] and _f.__name__==\"_f\"","sol":"from functools import wraps\ndef lap(n):\n    def trang_tri(f):\n        @wraps(f)\n        def goi(*a, **k):\n            return [f(*a, **k) for _ in range(n)]\n        return goi\n    return trang_tri"}},"JSON và Regex":{"H":{"task":"Viết sdt(s) lấy mọi số điện thoại 10 chữ số bắt đầu bằng 0 (không nằm trong dãy số dài hơn).","check":"assert sdt(\"goi 0912345678 hoac 0987654321, ma 109123456789\")==[\"0912345678\",\"0987654321\"]","sol":"import re\ndef sdt(s):\n    return re.findall(r\"(?<!\\d)0\\d{9}(?!\\d)\", s)"},"X":{"task":"Viết lam_phang(d) biến dict lồng nhau thành 1 cấp, khóa nối bằng dấu chấm.","check":"assert lam_phang({\"a\":1,\"b\":{\"c\":2,\"d\":{\"e\":3}},\"f\":{}})=={\"a\":1,\"b.c\":2,\"b.d.e\":3}","sol":"def lam_phang(d, goc=\"\"):\n    kq = {}\n    for k,v in d.items():\n        if isinstance(v, dict):\n            kq.update(lam_phang(v, goc+k+\".\"))\n        else:\n            kq[goc+k] = v\n    return kq"}},"Kiểm thử và gỡ lỗi":{"H":{"task":"Viết kiem_thu(ham, bo) với bo là list (tuple đối số, kết quả đúng); trả list chỉ số các ca sai (kể cả ném lỗi).","check":"assert kiem_thu(lambda a,b:a/b, [((4,2),2),((1,0),0),((9,3),4)])==[1,2]","sol":"def kiem_thu(ham, bo):\n    sai = []\n    for i,(a,kq) in enumerate(bo):\n        try:\n            if ham(*a) != kq: sai.append(i)\n        except Exception:\n            sai.append(i)\n    return sai"},"X":{"task":"Hàm trung_vi phải đúng: viết trung_vi(ds) không sửa ds gốc, xử lý cả độ dài chẵn, ds rỗng ném ValueError.","check":"a=[3,1,2]; assert trung_vi(a)==2 and a==[3,1,2] and trung_vi([4,1,3,2])==2.5\ntry: trung_vi([]); raise SystemError\nexcept ValueError: pass","sol":"def trung_vi(ds):\n    if not ds: raise ValueError(\"rỗng\")\n    b = sorted(ds); n = len(b)\n    return b[n//2] if n % 2 else (b[n//2-1]+b[n//2])/2"}},"Phương thức đặc biệt":{"H":{"task":"Viết class PS(tu, mau) phân số có __add__, __eq__, __str__ dạng \"a/b\" đã rút gọn.","check":"assert str(PS(1,2)+PS(1,3))==\"5/6\" and PS(2,4)==PS(1,2) and str(PS(2,4))==\"1/2\"","sol":"from math import gcd\nclass PS:\n    def __init__(self, tu, mau):\n        g = gcd(tu, mau)\n        self.tu, self.mau = tu//g, mau//g\n    def __add__(self, o): return PS(self.tu*o.mau+o.tu*self.mau, self.mau*o.mau)\n    def __eq__(self, o): return (self.tu,self.mau)==(o.tu,o.mau)\n    def __str__(self): return f\"{self.tu}/{self.mau}\""},"X":{"task":"Viết class DaThuc(hs) (hs[i] là hệ số x^i) có __add__, __mul__, __call__(x), __eq__ (bỏ qua số 0 cuối).","check":"a=DaThuc([1,1]); assert a*a==DaThuc([1,2,1]) and (a+DaThuc([0,-1]))==DaThuc([1]) and (a*a)(3)==16","sol":"class DaThuc:\n    def __init__(self, hs):\n        h = list(hs)\n        while h and h[-1] == 0: h.pop()\n        self.hs = h\n    def __add__(self, o):\n        n = max(len(self.hs), len(o.hs))\n        g = lambda h,i: h[i] if i < len(h) else 0\n        return DaThuc([g(self.hs,i)+g(o.hs,i) for i in range(n)])\n    def __mul__(self, o):\n        r = [0]*(len(self.hs)+len(o.hs))\n        for i,a in enumerate(self.hs):\n            for j,b in enumerate(o.hs):\n                r[i+j] += a*b\n        return DaThuc(r)\n    def __call__(self, x): return sum(a*x**i for i,a in enumerate(self.hs))\n    def __eq__(self, o): return self.hs == o.hs"}},"property, classmethod, staticmethod":{"H":{"task":"Viết class NhietDo(c) có property f (đọc và gán) đổi qua độ F.","check":"t=NhietDo(100); assert t.f==212; t.f=32; assert t.c==0","sol":"class NhietDo:\n    def __init__(self, c): self.c = c\n    @property\n    def f(self): return self.c*9/5+32\n    @f.setter\n    def f(self, v): self.c = (v-32)*5/9"},"X":{"task":"Viết class Ngay(d,m,y): staticmethod nhuan(y), classmethod tu_chuoi(\"dd/mm/yyyy\"); ngày không hợp lệ ném ValueError.","check":"assert Ngay.nhuan(2024) and Ngay.tu_chuoi(\"29/02/2024\").d==29\nfor s in [\"29/02/2025\",\"31/04/2027\",\"1/13/2027\",\"0/1/2027\"]:\n    try: Ngay.tu_chuoi(s); raise SystemError\n    except ValueError: pass","sol":"class Ngay:\n    def __init__(self, d, m, y):\n        ds = [31, 29 if self.nhuan(y) else 28,31,30,31,30,31,31,30,31,30,31]\n        if not (1 <= m <= 12 and 1 <= d <= ds[m-1]):\n            raise ValueError(\"Ngày sai\")\n        self.d, self.m, self.y = d, m, y\n    @staticmethod\n    def nhuan(y): return y%400==0 or (y%4==0 and y%100!=0)\n    @classmethod\n    def tu_chuoi(cls, s): return cls(*map(int, s.split(\"/\")))"}},"dataclass, Enum và gợi ý kiểu":{"H":{"task":"Tạo dataclass SP(ten, gia, sl=1) có property tien; hàm tong(ds).","check":"assert tong([SP(\"a\",10,3),SP(\"b\",5)])==35","sol":"from dataclasses import dataclass\n@dataclass\nclass SP:\n    ten: str\n    gia: int\n    sl: int = 1\n    @property\n    def tien(self): return self.gia*self.sl\ndef tong(ds):\n    return sum(s.tien for s in ds)"},"X":{"task":"Tạo Enum TT (MOI, DANG, XONG) và dataclass(order=True) Viec(uu_tien, ten, tt=TT.MOI) với tien_len(); XONG gọi tiếp ném ValueError.","check":"v=Viec(2,\"a\"); assert v.tt==TT.MOI; v.tien_len(); assert v.tt==TT.DANG; v.tien_len(); assert v.tt==TT.XONG and Viec(1,\"z\")<v\ntry: v.tien_len(); raise SystemError\nexcept ValueError: pass","sol":"from dataclasses import dataclass\nfrom enum import Enum\nclass TT(Enum):\n    MOI = 1\n    DANG = 2\n    XONG = 3\n@dataclass(order=True)\nclass Viec:\n    uu_tien: int\n    ten: str\n    tt: TT = TT.MOI\n    def tien_len(self):\n        self.tt = TT(self.tt.value+1)"}},"Lớp trừu tượng":{"H":{"task":"Tạo ABC PhuongTien có abstract toc_do(); phương thức thoi_gian(km) dùng chung; lớp XeDap (15), OTo (60).","check":"import inspect\nassert inspect.isabstract(PhuongTien) and XeDap().thoi_gian(30)==2 and OTo().thoi_gian(30)==0.5","sol":"from abc import ABC, abstractmethod\nclass PhuongTien(ABC):\n    @abstractmethod\n    def toc_do(self): ...\n    def thoi_gian(self, km): return km/self.toc_do()\nclass XeDap(PhuongTien):\n    def toc_do(self): return 15\nclass OTo(PhuongTien):\n    def toc_do(self): return 60"},"X":{"task":"Tạo ABC Lenh (do(ds), undo(ds)), lớp Them(x), class May có list ds, chay(lenh), hoan_tac().","check":"m=May(); m.chay(Them(1)); m.chay(Them(2)); assert m.ds==[1,2]; m.hoan_tac(); assert m.ds==[1]; m.hoan_tac(); m.hoan_tac(); assert m.ds==[]\nimport inspect\nassert inspect.isabstract(Lenh)","sol":"from abc import ABC, abstractmethod\nclass Lenh(ABC):\n    @abstractmethod\n    def do(self, ds): ...\n    @abstractmethod\n    def undo(self, ds): ...\nclass Them(Lenh):\n    def __init__(self, x): self.x = x\n    def do(self, ds): ds.append(self.x)\n    def undo(self, ds): ds.pop()\nclass May:\n    def __init__(self): self.ds, self.log = [], []\n    def chay(self, l):\n        l.do(self.ds); self.log.append(l)\n    def hoan_tac(self):\n        if self.log: self.log.pop().undo(self.ds)"}},"Lỗi tự định nghĩa và context manager":{"H":{"task":"Viết context manager BoQua(loai) dạng class: nuốt đúng loại lỗi đó, thuộc tính loi giữ lỗi đã bắt.","check":"with BoQua(KeyError) as b: {}[\"x\"]\nassert isinstance(b.loi,KeyError)\ntry:\n    with BoQua(KeyError): 1/0\n    raise SystemError\nexcept ZeroDivisionError: pass","sol":"class BoQua:\n    def __init__(self, loai): self.loai, self.loi = loai, None\n    def __enter__(self): return self\n    def __exit__(self, t, e, tb):\n        if t and issubclass(t, self.loai):\n            self.loi = e\n            return True"},"X":{"task":"Viết context manager giao_dich(d): nếu khối with lỗi thì khôi phục dict d như cũ (kể cả dữ liệu lồng) rồi ném lại.","check":"d={\"a\":[1]}\ntry:\n    with giao_dich(d): d[\"a\"].append(2); d[\"b\"]=1; 1/0\nexcept ZeroDivisionError: pass\nelse: raise SystemError\nassert d=={\"a\":[1]}\nwith giao_dich(d): d[\"c\"]=3\nassert d[\"c\"]==3","sol":"from contextlib import contextmanager\nfrom copy import deepcopy\n@contextmanager\ndef giao_dich(d):\n    cu = deepcopy(d)\n    try:\n        yield d\n    except Exception:\n        d.clear(); d.update(cu)\n        raise"}},"collections, itertools, functools":{"H":{"task":"Viết top(van_ban, k) trả k từ xuất hiện nhiều nhất (không phân biệt hoa thường), hòa thì theo abc.","check":"assert top(\"b a B c a b\",2)==[\"b\",\"a\"] and top(\"y x\",2)==[\"x\",\"y\"]","sol":"from collections import Counter\ndef top(van_ban, k):\n    c = Counter(van_ban.lower().split())\n    return sorted(c, key=lambda t:(-c[t], t))[:k]"},"X":{"task":"Viết du_tong(ds, t) trả số tập con (theo vị trí) có tổng đúng bằng t, len(ds) tới 60.","check":"assert du_tong([1,2,3,3],3)==3 and du_tong([1]*60,30)==118264581564861424","sol":"from collections import Counter\ndef du_tong(ds, t):\n    c = Counter({0:1})\n    for x in ds:\n        m = c.copy()\n        for s,n in c.items():\n            m[s+x] += n\n        c = m\n    return c[t]"}},"Ngày giờ":{"H":{"task":"Viết tuoi(sinh, hom_nay) với hai chuỗi \"dd/mm/yyyy\", trả số tuổi tròn.","check":"assert tuoi(\"30/12/2009\",\"29/12/2026\")==16 and tuoi(\"29/12/2009\",\"29/12/2026\")==17","sol":"from datetime import datetime\ndef tuoi(sinh, hom_nay):\n    a = datetime.strptime(sinh,\"%d/%m/%Y\")\n    b = datetime.strptime(hom_nay,\"%d/%m/%Y\")\n    return b.year-a.year-((b.month,b.day)<(a.month,a.day))"},"X":{"task":"Viết ngay_lam(bat_dau, n) với bat_dau là date: trả ngày sau n ngày làm việc (bỏ thứ 7, chủ nhật).","check":"from datetime import date\nassert ngay_lam(date(2027,1,1),1)==date(2027,1,4) and ngay_lam(date(2027,1,4),10)==date(2027,1,18) and ngay_lam(date(2027,1,2),0)==date(2027,1,2)","sol":"from datetime import timedelta\ndef ngay_lam(bat_dau, n):\n    d = bat_dau\n    while n:\n        d += timedelta(days=1)\n        if d.weekday() < 5: n -= 1\n    return d"}},"pathlib, os và CSV":{"H":{"task":"Viết tb_csv(ten_file, cot) trả trung bình một cột số trong file CSV có tiêu đề.","check":"open(\"h.csv\",\"w\").write(\"ten,diem\\nA,8\\nB,9\\n\"); assert tb_csv(\"h.csv\",\"diem\")==8.5","sol":"import csv\ndef tb_csv(ten_file, cot):\n    with open(ten_file, newline=\"\") as f:\n        v = [float(r[cot]) for r in csv.DictReader(f)]\n    return sum(v)/len(v)"},"X":{"task":"Viết dem_duoi(thu_muc) đếm số file theo phần mở rộng (chữ thường) trong thư mục và mọi thư mục con.","check":"from pathlib import Path\nPath(\"zz/a/b\").mkdir(parents=True,exist_ok=True)\nfor p in [\"zz/x.PY\",\"zz/a/y.py\",\"zz/a/b/z.txt\"]: Path(p).write_text(\"\")\nassert dem_duoi(\"zz\")=={\".py\":2,\".txt\":1}","sol":"from pathlib import Path\nfrom collections import Counter\ndef dem_duoi(thu_muc):\n    return dict(Counter(p.suffix.lower() for p in Path(thu_muc).rglob(\"*\") if p.is_file()))"}},"logging và unittest":{"H":{"task":"Viết dem_muc(log) đếm số dòng theo mức (từ đầu tiên mỗi dòng), trả dict.","check":"assert dem_muc(\"INFO a\\nERROR b\\nINFO c\\n\")=={\"INFO\":2,\"ERROR\":1}","sol":"def dem_muc(log):\n    d = {}\n    for dong in log.splitlines():\n        if dong.strip():\n            m = dong.split()[0]\n            d[m] = d.get(m,0)+1\n    return d"},"X":{"task":"Viết chạy chay(lop_test): nhận lớp unittest.TestCase, chạy và trả (số test, số thất bại, số lỗi).","check":"import unittest\nclass _T(unittest.TestCase):\n    def test_a(self): self.assertEqual(1,1)\n    def test_b(self): self.assertEqual(1,2)\n    def test_c(self): 1/0\nassert chay(_T)==(3,1,1)","sol":"import unittest, io\ndef chay(lop_test):\n    bo = unittest.defaultTestLoader.loadTestsFromTestCase(lop_test)\n    r = unittest.TextTestRunner(stream=io.StringIO()).run(bo)\n    return (r.testsRun, len(r.failures), len(r.errors))"}},"pip, venv và gọi API":{"H":{"task":"Viết doc_yeu_cau(s) đọc nội dung requirements.txt, trả dict tên: phiên bản (\"\" nếu không ghi \"==\"); bỏ dòng trống và ghi chú.","check":"assert doc_yeu_cau(\"# x\\nflask==3.0\\n\\nrequests\\n\")=={\"flask\":\"3.0\",\"requests\":\"\"}","sol":"def doc_yeu_cau(s):\n    d = {}\n    for l in s.splitlines():\n        l = l.split(\"#\")[0].strip()\n        if l:\n            a, _, b = l.partition(\"==\")\n            d[a] = b\n    return d"},"X":{"task":"Viết lay_het(goi_api): goi_api(trang) trả chuỗi JSON {\"data\":[...],\"next\":số hoặc null}. Gom mọi data bắt đầu từ trang 1.","check":"import json\n_p={1:{\"data\":[1,2],\"next\":3},3:{\"data\":[],\"next\":7},7:{\"data\":[9],\"next\":None}}\nassert lay_het(lambda t: json.dumps(_p[t]))==[1,2,9]","sol":"import json\ndef lay_het(goi_api):\n    kq, t = [], 1\n    while t is not None:\n        r = json.loads(goi_api(t))\n        kq += r[\"data\"]\n        t = r[\"next\"]\n    return kq"}},"Dự án chương 3: Ngân hàng mini":{"H":{"task":"Viết NganHang: mo(ten, tien), chuyen(a,b,tien), du(ten). Thiếu tiền hoặc tiền <= 0 ném ValueError, không đổi số dư.","check":"n=NganHang(); n.mo(\"a\",100); n.mo(\"b\",0); n.chuyen(\"a\",\"b\",30); assert (n.du(\"a\"),n.du(\"b\"))==(70,30)\nfor t in (999,-5,0):\n    try: n.chuyen(\"a\",\"b\",t); raise SystemError\n    except ValueError: pass\nassert (n.du(\"a\"),n.du(\"b\"))==(70,30)","sol":"class NganHang:\n    def __init__(self): self.d = {}\n    def mo(self, t, tien): self.d[t] = tien\n    def du(self, t): return self.d[t]\n    def chuyen(self, a, b, tien):\n        if tien <= 0 or self.d[a] < tien or b not in self.d:\n            raise ValueError(\"Không hợp lệ\")\n        self.d[a] -= tien\n        self.d[b] += tien"},"X":{"task":"Viết xu_ly(so_du, giao_dich): giao_dich là list (từ, đến, tiền). Áp dụng lần lượt, bỏ qua giao dịch không hợp lệ (thiếu tiền, tài khoản lạ, tiền<=0). Trả (số dư mới, list chỉ số bị bỏ), không sửa so_du gốc.","check":"s={\"a\":50,\"b\":0}; assert xu_ly(s,[(\"a\",\"b\",30),(\"b\",\"c\",1),(\"a\",\"b\",30),(\"b\",\"a\",-1),(\"b\",\"a\",30)])==({\"a\":50,\"b\":0},[1,2,3]) and s=={\"a\":50,\"b\":0}","sol":"def xu_ly(so_du, giao_dich):\n    d, bo = dict(so_du), []\n    for i,(a,b,t) in enumerate(giao_dich):\n        if a in d and b in d and 0 < t <= d[a]:\n            d[a] -= t; d[b] += t\n        else:\n            bo.append(i)\n    return d, bo"}},"Độ phức tạp Big O":{"H":{"task":"Viết hai_so(ds, t) trả cặp chỉ số (i, j), i<j, có ds[i]+ds[j]==t, O(n); không có trả None.","check":"assert hai_so([2,7,11,15],9)==(0,1) and hai_so([3,3],6)==(0,1) and hai_so([1],2) is None and hai_so(list(range(100000)),199997)==(99998,99999)","sol":"def hai_so(ds, t):\n    vt = {}\n    for j,x in enumerate(ds):\n        if t-x in vt: return (vt[t-x], j)\n        vt[x] = j\n    return None"},"X":{"task":"Viết dem_doan(ds, k) đếm số đoạn liên tiếp có tổng bằng k, O(n).","check":"assert dem_doan([1,1,1],2)==2 and dem_doan([1,-1,0],0)==3 and dem_doan([0]*100000,0)==5000050000","sol":"def dem_doan(ds, k):\n    c, s, kq = {0:1}, 0, 0\n    for x in ds:\n        s += x\n        kq += c.get(s-k, 0)\n        c[s] = c.get(s,0)+1\n    return kq"}},"Tìm kiếm nhị phân":{"H":{"task":"Viết khoang(ds, x) trả (vị trí đầu, vị trí cuối) của x trong list đã sắp, không có trả (-1,-1), O(log n).","check":"assert khoang([1,2,2,2,3],2)==(1,3) and khoang([1,3],2)==(-1,-1) and khoang([],1)==(-1,-1)","sol":"from bisect import bisect_left, bisect_right\ndef khoang(ds, x):\n    a, b = bisect_left(ds,x), bisect_right(ds,x)\n    return (a, b-1) if a < b else (-1,-1)"},"X":{"task":"Viết tai_trong(hang, ngay): tải trọng nhỏ nhất của tàu để chở hết hàng theo đúng thứ tự trong số ngày cho trước.","check":"assert tai_trong([1,2,3,4,5,6,7,8,9,10],5)==15 and tai_trong([3,2,2,4,1,4],3)==6 and tai_trong([500]*1000,1)==500000","sol":"def tai_trong(hang, ngay):\n    l, r = max(hang), sum(hang)\n    while l < r:\n        m = (l+r)//2\n        d, s = 1, 0\n        for x in hang:\n            if s+x > m:\n                d += 1; s = 0\n            s += x\n        if d <= ngay: r = m\n        else: l = m+1\n    return l"}},"Sắp xếp":{"H":{"task":"Viết quick_sort(a) (không dùng sorted/sort).","check":"assert quick_sort([5,2,9,2,1])==[1,2,2,5,9] and quick_sort([])==[]","sol":"def quick_sort(a):\n    if len(a) <= 1: return a\n    p = a[len(a)//2]\n    return (quick_sort([x for x in a if x < p]) + [x for x in a if x == p]\n            + quick_sort([x for x in a if x > p]))"},"X":{"task":"Viết dem_nghich_the(a): số cặp i<j mà a[i]>a[j], O(n log n).","check":"assert dem_nghich_the([2,4,1,3,5])==3 and dem_nghich_the(list(range(50000,0,-1)))==1249975000","sol":"def dem_nghich_the(a):\n    def chay(a):\n        if len(a) <= 1: return a, 0\n        m = len(a)//2\n        l, x = chay(a[:m]); r, y = chay(a[m:])\n        kq, i, j, n = [], 0, 0, x+y\n        while i < len(l) and j < len(r):\n            if l[i] <= r[j]:\n                kq.append(l[i]); i += 1\n            else:\n                kq.append(r[j]); j += 1; n += len(l)-i\n        return kq+l[i:]+r[j:], n\n    return chay(a)[1]"}},"Stack và Queue":{"H":{"task":"Viết lon_hon_ke(ds): với mỗi phần tử trả số lớn hơn đầu tiên bên phải, không có là -1, O(n).","check":"assert lon_hon_ke([2,1,2,4,3])==[4,2,4,-1,-1]","sol":"def lon_hon_ke(ds):\n    kq, st = [-1]*len(ds), []\n    for i,x in enumerate(ds):\n        while st and ds[st[-1]] < x:\n            kq[st.pop()] = x\n        st.append(i)\n    return kq"},"X":{"task":"Viết cua_so_max(ds, k): max của mỗi cửa sổ k phần tử liên tiếp, O(n) bằng deque.","check":"assert cua_so_max([1,3,-1,-3,5,3,6,7],3)==[3,3,5,5,6,7] and len(cua_so_max(list(range(200000)),100000))==100001","sol":"from collections import deque\ndef cua_so_max(ds, k):\n    q, kq = deque(), []\n    for i,x in enumerate(ds):\n        while q and ds[q[-1]] <= x: q.pop()\n        q.append(i)\n        if q[0] <= i-k: q.popleft()\n        if i >= k-1: kq.append(ds[q[0]])\n    return kq"}},"Đệ quy và quy hoạch động":{"H":{"task":"Viết doi_it_nhat(menh, n): số đồng ít nhất để đổi n, không đổi được trả -1.","check":"assert doi_it_nhat([1,3,4],6)==2 and doi_it_nhat([2],3)==-1 and doi_it_nhat([1,5,10,25],0)==0","sol":"def doi_it_nhat(menh, n):\n    d = [0]+[10**9]*n\n    for i in range(1,n+1):\n        d[i] = min((d[i-m]+1 for m in menh if m <= i), default=10**9)\n    return d[n] if d[n] < 10**9 else -1"},"X":{"task":"Viết sua_chuoi(a, b): khoảng cách chỉnh sửa (thêm, xóa, thay) nhỏ nhất để biến a thành b.","check":"assert sua_chuoi(\"kitten\",\"sitting\")==3 and sua_chuoi(\"\",\"abc\")==3 and sua_chuoi(\"a\"*500,\"a\"*500)==0","sol":"def sua_chuoi(a, b):\n    d = list(range(len(b)+1))\n    for i,x in enumerate(a,1):\n        truoc, d[0] = d[0], i\n        for j,y in enumerate(b,1):\n            truoc, d[j] = d[j], min(d[j]+1, d[j-1]+1, truoc+(x!=y))\n    return d[-1]"}},"Linked list và Cây":{"H":{"task":"Cho class Nut(v, sau=None). Viết dao(dau) đảo ngược danh sách liên kết, trả đầu mới. (Phải tự khai báo Nut.)","check":"h=Nut(1,Nut(2,Nut(3))); h=dao(h); r=[]\nwhile h: r.append(h.v); h=h.sau\nassert r==[3,2,1] and dao(None) is None","sol":"class Nut:\n    def __init__(self, v, sau=None):\n        self.v, self.sau = v, sau\ndef dao(dau):\n    truoc = None\n    while dau:\n        dau.sau, truoc, dau = truoc, dau, dau.sau\n    return truoc"},"X":{"task":"Cây là tuple (giá_trị, trái, phải) hoặc None. Viết la_bst(c) kiểm tra cây tìm kiếm nhị phân hợp lệ (không trùng).","check":"n=lambda v,l=None,r=None:(v,l,r)\nassert la_bst(None) and la_bst(n(5,n(3),n(8))) and not la_bst(n(5,n(3,None,n(6)),n(8))) and not la_bst(n(1,n(1)))","sol":"def la_bst(c, lo=float(\"-inf\"), hi=float(\"inf\")):\n    if c is None: return True\n    v,l,r = c\n    return lo < v < hi and la_bst(l,lo,v) and la_bst(r,v,hi)"}},"Đồ thị: BFS":{"H":{"task":"Viết duong_di(g, s, t) trả list đỉnh của đường ngắn nhất (ít cạnh nhất) từ s đến t, không có trả [].","check":"g={\"A\":[\"B\",\"C\"],\"B\":[\"D\"],\"C\":[\"E\"],\"D\":[\"E\"],\"E\":[]}\nassert duong_di(g,\"A\",\"E\")==[\"A\",\"C\",\"E\"] and duong_di(g,\"E\",\"A\")==[] and duong_di(g,\"A\",\"A\")==[\"A\"]","sol":"from collections import deque\ndef duong_di(g, s, t):\n    cha, q = {s: None}, deque([s])\n    while q:\n        u = q.popleft()\n        if u == t:\n            kq = []\n            while u is not None:\n                kq.append(u); u = cha[u]\n            return kq[::-1]\n        for v in g[u]:\n            if v not in cha:\n                cha[v] = u; q.append(v)\n    return []"},"X":{"task":"Viết me_cung(luoi): luoi là list chuỗi, \"#\" là tường; trả số bước ngắn nhất từ góc trên trái tới góc dưới phải, được phá tối đa 1 bức tường; không được trả -1.","check":"assert me_cung([\"..#\",\"##.\",\"...\"])==4 and me_cung([\".##\",\"###\",\"##.\"])==-1 and me_cung([\".\"])==0","sol":"from collections import deque\ndef me_cung(luoi):\n    R, C = len(luoi), len(luoi[0])\n    q, da = deque([(0,0,1,0)]), {(0,0,1)}\n    while q:\n        r,c,p,d = q.popleft()\n        if (r,c) == (R-1,C-1): return d\n        for x,y in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):\n            if 0 <= x < R and 0 <= y < C:\n                k = p-(luoi[x][y]==\"#\")\n                if k >= 0 and (x,y,k) not in da:\n                    da.add((x,y,k)); q.append((x,y,k,d+1))\n    return -1"}},"Cơ sở dữ liệu SQL":{"H":{"task":"Viết tong_theo_khach(don) với don là list (khách, tiền): dùng sqlite3 GROUP BY, trả list (khách, tổng) theo tổng giảm.","check":"assert tong_theo_khach([(\"a\",5),(\"b\",20),(\"a\",7)])==[(\"b\",20),(\"a\",12)]","sol":"import sqlite3\ndef tong_theo_khach(don):\n    db = sqlite3.connect(\":memory:\")\n    db.execute(\"create table d(k text, t int)\")\n    db.executemany(\"insert into d values(?,?)\", don)\n    return db.execute(\"select k, sum(t) from d group by k order by 2 desc\").fetchall()"},"X":{"task":"Viết chua_mua(khach, don): khach là list (id, tên), don là list (id_khach). Dùng LEFT JOIN trả tên khách chưa mua, theo abc.","check":"assert chua_mua([(1,\"C\"),(2,\"A\"),(3,\"B\")],[3,3])==[\"A\",\"C\"]","sol":"import sqlite3\ndef chua_mua(khach, don):\n    db = sqlite3.connect(\":memory:\")\n    db.execute(\"create table k(id int, ten text)\")\n    db.execute(\"create table d(kid int)\")\n    db.executemany(\"insert into k values(?,?)\", khach)\n    db.executemany(\"insert into d values(?)\", [(x,) for x in don])\n    q = \"select ten from k left join d on d.kid=k.id where d.kid is null order by ten\"\n    return [r[0] for r in db.execute(q)]"}},"Hàng đợi ưu tiên (heap)":{"H":{"task":"Viết gop_k(ds) gộp k list đã sắp thành một list sắp, dùng heapq.","check":"assert gop_k([[1,4,7],[2,5],[],[3,6]])==[1,2,3,4,5,6,7]","sol":"import heapq\ndef gop_k(ds):\n    return list(heapq.merge(*ds))"},"X":{"task":"Viết trung_vi_dong(so) trả list trung vị sau mỗi số được thêm, O(n log n) bằng hai heap.","check":"assert trung_vi_dong([5,15,1,3])==[5,10,5,4] and len(trung_vi_dong(list(range(100000))))==100000","sol":"import heapq\ndef trung_vi_dong(so):\n    nho, lon, kq = [], [], []\n    for x in so:\n        heapq.heappush(nho, -x)\n        heapq.heappush(lon, -heapq.heappop(nho))\n        if len(lon) > len(nho):\n            heapq.heappush(nho, -heapq.heappop(lon))\n        kq.append(-nho[0] if len(nho) > len(lon) else (lon[0]-nho[0])/2)\n    return kq"}},"Đường đi ngắn nhất (Dijkstra)":{"H":{"task":"Viết ngan_nhat(g, s, t) với g = {đỉnh: {kề: trọng số}}, trả độ dài ngắn nhất hoặc -1.","check":"g={\"A\":{\"B\":4,\"C\":1},\"C\":{\"B\":2},\"B\":{\"D\":5},\"D\":{}}\nassert ngan_nhat(g,\"A\",\"D\")==8 and ngan_nhat(g,\"D\",\"A\")==-1 and ngan_nhat(g,\"A\",\"A\")==0","sol":"import heapq\ndef ngan_nhat(g, s, t):\n    q, da = [(0,s)], set()\n    while q:\n        d,u = heapq.heappop(q)\n        if u == t: return d\n        if u in da: continue\n        da.add(u)\n        for v,w in g[u].items():\n            heapq.heappush(q, (d+w, v))\n    return -1"},"X":{"task":"Viết re_nhat(n, ve, s, t, k): ve là list (từ, đến, giá); giá rẻ nhất bay từ s đến t với tối đa k lần dừng; không được trả -1.","check":"ve=[(0,1,100),(1,2,100),(2,0,100),(1,3,600),(2,3,200),(0,3,900)]\nassert re_nhat(4,ve,0,3,1)==700 and re_nhat(4,ve,0,3,2)==400 and re_nhat(4,ve,0,3,0)==900 and re_nhat(4,ve,3,0,3)==-1","sol":"def re_nhat(n, ve, s, t, k):\n    INF = float(\"inf\")\n    d = [INF]*n\n    d[s] = 0\n    for _ in range(k+1):\n        m = d[:]\n        for a,b,g in ve:\n            m[b] = min(m[b], d[a]+g)\n        d = m\n    return d[t] if d[t] < INF else -1"}},"Quay lui":{"H":{"task":"Viết tap_con(ds) trả mọi tập con (list), sắp theo sorted().","check":"assert tap_con([1,2,3])==[[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]]","sol":"def tap_con(ds):\n    kq = [[]]\n    for x in ds:\n        kq += [t+[x] for t in kq]\n    return sorted(kq)"},"X":{"task":"Viết hau(n): số cách đặt n quân hậu trên bàn n x n không ăn nhau.","check":"assert [hau(i) for i in (1,2,4,6,8)]==[1,0,2,4,92] and hau(10)==724","sol":"def hau(n):\n    def dat(h, c, a, b):\n        if h == n: return 1\n        return sum(dat(h+1, c|{x}, a|{h+x}, b|{h-x}) for x in range(n)\n                   if x not in c and h+x not in a and h-x not in b)\n    return dat(0, set(), set(), set())"}},"Tham lam":{"H":{"task":"Viết so_buoi(lich): lich là list (bắt đầu, kết thúc); số buổi nhiều nhất dự được, không chồng nhau.","check":"assert so_buoi([(1,4),(3,5),(0,6),(5,7),(8,9),(5,9)])==3 and so_buoi([])==0","sol":"def so_buoi(lich):\n    dem, cuoi = 0, float(\"-inf\")\n    for a,b in sorted(lich, key=lambda p:p[1]):\n        if a >= cuoi:\n            dem += 1; cuoi = b\n    return dem"},"X":{"task":"Viết so_phong(lich): số phòng ít nhất để tổ chức hết các buổi (bắt đầu, kết thúc); buổi kết thúc lúc t nhường phòng cho buổi bắt đầu lúc t.","check":"assert so_phong([(0,30),(5,10),(15,20)])==2 and so_phong([(1,2),(2,3)])==1 and so_phong([])==0","sol":"import heapq\ndef so_phong(lich):\n    h = []\n    for a,b in sorted(lich):\n        if h and h[0] <= a:\n            heapq.heapreplace(h, b)\n        else:\n            heapq.heappush(h, b)\n    return len(h)"}},"Bảng băm":{"H":{"task":"Viết ky_tu_dau(s): ký tự đầu tiên chỉ xuất hiện một lần, không có trả None.","check":"assert ky_tu_dau(\"aabcb\")==\"c\" and ky_tu_dau(\"aa\") is None","sol":"def ky_tu_dau(s):\n    d = {}\n    for c in s: d[c] = d.get(c,0)+1\n    return next((c for c in s if d[c]==1), None)"},"X":{"task":"Viết class BangBam (không dùng dict): put(k,v), get(k) (không có trả None), remove(k), __len__; tự tăng gấp đôi khi đầy 70%.","check":"b=BangBam()\nfor i in range(2000): b.put(i,i*i)\nb.put(3,0); assert len(b)==2000 and b.get(3)==0 and b.get(1999)==1999**2; b.remove(3); b.remove(-1); assert b.get(3) is None and len(b)==1999","sol":"class BangBam:\n    def __init__(self):\n        self.b, self.n = [[] for _ in range(8)], 0\n    def _ngan(self, k): return self.b[hash(k)%len(self.b)]\n    def put(self, k, v):\n        ng = self._ngan(k)\n        for i,(a,_) in enumerate(ng):\n            if a == k:\n                ng[i] = (k,v); return\n        ng.append((k,v)); self.n += 1\n        if self.n > 0.7*len(self.b):\n            cu = [p for x in self.b for p in x]\n            self.b = [[] for _ in range(len(self.b)*2)]\n            for a,c in cu: self._ngan(a).append((a,c))\n    def get(self, k):\n        return next((v for a,v in self._ngan(k) if a == k), None)\n    def remove(self, k):\n        ng = self._ngan(k)\n        for i,(a,_) in enumerate(ng):\n            if a == k:\n                del ng[i]; self.n -= 1; return\n    def __len__(self): return self.n"}},"Đạo đức và pháp luật":{"H":{"task":"Viết trong_pham_vi(ip, pham_vi): pham_vi là list mạng CIDR được phép kiểm thử; trả True/False.","check":"assert trong_pham_vi(\"10.0.0.5\",[\"10.0.0.0/24\"]) and not trong_pham_vi(\"10.0.1.5\",[\"10.0.0.0/24\"]) and not trong_pham_vi(\"1.1.1.1\",[])","sol":"import ipaddress\ndef trong_pham_vi(ip, pham_vi):\n    a = ipaddress.ip_address(ip)\n    return any(a in ipaddress.ip_network(m) for m in pham_vi)"},"X":{"task":"Viết duoc_thu(ip, ngay, giay_phep): giay_phep là list dict {\"mang\",\"tu\",\"den\",\"loai_tru\"}; ngày dạng \"YYYY-MM-DD\". Được thử nếu có giấy phép còn hạn chứa ip và ip không nằm trong loai_tru (list IP).","check":"g=[{\"mang\":\"10.0.0.0/24\",\"tu\":\"2027-01-01\",\"den\":\"2027-01-31\",\"loai_tru\":[\"10.0.0.1\"]}]\nassert duoc_thu(\"10.0.0.2\",\"2027-01-31\",g) and not duoc_thu(\"10.0.0.1\",\"2027-01-05\",g) and not duoc_thu(\"10.0.0.2\",\"2027-02-01\",g) and not duoc_thu(\"10.0.1.2\",\"2027-01-05\",g)","sol":"import ipaddress\ndef duoc_thu(ip, ngay, giay_phep):\n    a = ipaddress.ip_address(ip)\n    return any(a in ipaddress.ip_network(g[\"mang\"]) and g[\"tu\"] <= ngay <= g[\"den\"]\n               and ip not in g[\"loai_tru\"] for g in giay_phep)"}},"Băm (hash)":{"H":{"task":"Viết bam_file(ten_file) tính SHA-256 hex, đọc từng khối 4096 byte.","check":"import hashlib\nopen(\"f.bin\",\"wb\").write(b\"x\"*10000); assert bam_file(\"f.bin\")==hashlib.sha256(b\"x\"*10000).hexdigest()","sol":"import hashlib\ndef bam_file(ten_file):\n    h = hashlib.sha256()\n    with open(ten_file,\"rb\") as f:\n        while k := f.read(4096):\n            h.update(k)\n    return h.hexdigest()"},"X":{"task":"Viết merkle(ds): ds là list bytes; lá = sha256(x), mỗi tầng băm ghép từng cặp (lẻ thì nhân đôi nút cuối); trả gốc dạng hex.","check":"import hashlib\ns=lambda b:hashlib.sha256(b).digest()\nassert merkle([b\"a\"])==s(b\"a\").hex() and merkle([b\"a\",b\"b\",b\"c\"])==s(s(s(b\"a\")+s(b\"b\"))+s(s(b\"c\")+s(b\"c\"))).hex()","sol":"import hashlib\ndef merkle(ds):\n    s = lambda b: hashlib.sha256(b).digest()\n    t = [s(x) for x in ds]\n    while len(t) > 1:\n        if len(t) % 2: t.append(t[-1])\n        t = [s(t[i]+t[i+1]) for i in range(0,len(t),2)]\n    return t[0].hex()"}},"Lưu mật khẩu an toàn":{"H":{"task":"Viết tao(mk) trả chuỗi \"muoi_hex$bam_hex\" (PBKDF2-SHA256, muối 16 byte, 100000 vòng) và kiem(mk, luu).","check":"a=tao(\"abc\"); b=tao(\"abc\"); assert a!=b and kiem(\"abc\",a) and not kiem(\"abd\",a) and len(a.split(\"$\")[0])==32","sol":"import hashlib, secrets, hmac\ndef _b(mk, muoi):\n    return hashlib.pbkdf2_hmac(\"sha256\", mk.encode(), muoi, 100_000)\ndef tao(mk):\n    m = secrets.token_bytes(16)\n    return m.hex()+\"$\"+_b(mk,m).hex()\ndef kiem(mk, luu):\n    m,h = luu.split(\"$\")\n    return hmac.compare_digest(_b(mk, bytes.fromhex(m)).hex(), h)"},"X":{"task":"Viết diem_mk(mk, cam): 0 nếu mk (chữ thường) chứa từ nào trong tập cam; ngược lại mỗi tiêu chí 1 điểm: dài>=12, có hoa, thường, số, ký tự đặc biệt, không có 3 ký tự giống nhau liên tiếp.","check":"assert diem_mk(\"MatKhau123!\",{\"matkhau\"})==0 and diem_mk(\"Xk9!pQ2@zL7#\",set())==6 and diem_mk(\"aaa\",set())==1","sol":"import re\ndef diem_mk(mk, cam):\n    if any(t in mk.lower() for t in cam): return 0\n    return sum([len(mk)>=12, any(c.isupper() for c in mk), any(c.islower() for c in mk),\n                any(c.isdigit() for c in mk), any(not c.isalnum() for c in mk),\n                not re.search(r\"(.)\\1\\1\", mk)])"}},"Mã hóa cổ điển":{"H":{"task":"Viết vigenere(s, khoa, giai=False) cho chữ thường a-z (ký tự khác giữ nguyên, không tiêu khóa).","check":"assert vigenere(\"attack at dawn\",\"lemon\")==\"lxfopv ef rnhr\" and vigenere(\"lxfopv ef rnhr\",\"lemon\",True)==\"attack at dawn\"","sol":"def vigenere(s, khoa, giai=False):\n    kq, i = \"\", 0\n    for c in s:\n        if \"a\" <= c <= \"z\":\n            k = ord(khoa[i%len(khoa)])-97\n            c = chr((ord(c)-97+(-k if giai else k))%26+97)\n            i += 1\n        kq += c\n    return kq"},"X":{"task":"Bài CTF: viết pha_xor(ma) với ma là bytes của câu tiếng Anh bị XOR 1 byte; trả (khóa, câu gốc) bằng cách chấm điểm tần suất chữ.","check":"g=b\"the quick brown fox jumps over the lazy dog and then sleeps all day\"\nassert pha_xor(bytes(x^77 for x in g))==(77,g)","sol":"def pha_xor(ma):\n    def diem(b): return sum(c in b\"etaoin shrdlu\" for c in b)\n    k = max(range(256), key=lambda k: diem(bytes(x^k for x in ma)))\n    return k, bytes(x^k for x in ma)"}},"Phân tích log":{"H":{"task":"Log mỗi dòng \"giờ TRẠNG_THÁI ip user\". Viết nghi_ngo(log, n) trả list IP sai >= n lần, đã sắp.","check":"l=\"1 FAIL b x\\n2 FAIL a x\\n3 FAIL b y\\n4 OK a x\\n5 FAIL a z\"; assert nghi_ngo(l,2)==[\"a\",\"b\"] and nghi_ngo(l,3)==[]","sol":"from collections import Counter\ndef nghi_ngo(log, n):\n    c = Counter(d.split()[2] for d in log.splitlines() if d.split()[1]==\"FAIL\")\n    return sorted(ip for ip,v in c.items() if v >= n)"},"X":{"task":"Log là list (giây, ip, ok) đã sắp theo giờ. Viết do_mk(log): trả tập IP có >=5 lần sai trong 60 giây rồi sau đó đăng nhập thành công.","check":"l=[(i,\"x\",False) for i in range(5)]+[(10,\"x\",True)]+[(i*100,\"y\",False) for i in range(1,6)]+[(900,\"y\",True),(901,\"z\",True)]\nl.sort(); assert do_mk(l)=={\"x\"}","sol":"def do_mk(log):\n    sai, co, kq = {}, set(), set()\n    for t,ip,ok in log:\n        if ok:\n            if ip in co: kq.add(ip)\n            continue\n        q = [x for x in sai.get(ip,[]) if t-x <= 60]+[t]\n        sai[ip] = q\n        if len(q) >= 5: co.add(ip)\n    return kq"}},"Chống SQL injection":{"H":{"task":"Viết dang_ky(db, ten, mk_bam) thêm vào bảng u(ten text primary key, mk text) an toàn; trả False nếu trùng tên.","check":"import sqlite3\nd=sqlite3.connect(\":memory:\"); d.execute(\"create table u(ten text primary key, mk text)\")\nx=\"a'); drop table u;--\"; assert dang_ky(d,x,\"h\") and not dang_ky(d,x,\"h\") and d.execute(\"select ten from u\").fetchone()[0]==x","sol":"import sqlite3\ndef dang_ky(db, ten, mk_bam):\n    try:\n        db.execute(\"insert into u values(?,?)\", (ten, mk_bam))\n        return True\n    except sqlite3.IntegrityError:\n        return False"},"X":{"task":"Tên cột không dùng được dấu ?. Viết lay(db, cot, giam) trả các dòng bảng sp(ten, gia) sắp theo cot; cot chỉ được \"ten\" hoặc \"gia\", khác thì ném ValueError.","check":"import sqlite3\nd=sqlite3.connect(\":memory:\"); d.execute(\"create table sp(ten text,gia int)\"); d.executemany(\"insert into sp values(?,?)\",[(\"b\",1),(\"a\",2)])\nassert lay(d,\"ten\",False)==[(\"a\",2),(\"b\",1)] and lay(d,\"gia\",True)==[(\"a\",2),(\"b\",1)]\ntry: lay(d,\"gia; drop table sp\",False); raise SystemError\nexcept ValueError: pass","sol":"def lay(db, cot, giam):\n    if cot not in (\"ten\",\"gia\"):\n        raise ValueError(\"Cột không hợp lệ\")\n    return db.execute(f\"select ten, gia from sp order by {cot} {'desc' if giam else 'asc'}\").fetchall()"}},"Mạng và địa chỉ IP":{"H":{"task":"Viết chia_mang(mang, prefix) trả list chuỗi các mạng con.","check":"assert chia_mang(\"192.168.1.0/24\",26)==[\"192.168.1.0/26\",\"192.168.1.64/26\",\"192.168.1.128/26\",\"192.168.1.192/26\"]","sol":"import ipaddress\ndef chia_mang(mang, prefix):\n    return [str(m) for m in ipaddress.ip_network(mang).subnets(new_prefix=prefix)]"},"X":{"task":"Viết ip_so(s) và so_ip(n) đổi IPv4 sang số và ngược lại, KHÔNG dùng ipaddress; IP sai ném ValueError.","check":"assert ip_so(\"192.168.1.1\")==3232235777 and so_ip(3232235777)==\"192.168.1.1\" and ip_so(\"0.0.0.0\")==0\nfor s in [\"256.1.1.1\",\"1.2.3\",\"a.b.c.d\",\"1.2.3.-4\"]:\n    try: ip_so(s); raise SystemError\n    except ValueError: pass","sol":"def ip_so(s):\n    p = s.split(\".\")\n    if len(p) != 4 or not all(x.isdigit() and int(x) < 256 for x in p):\n        raise ValueError(\"IP sai\")\n    n = 0\n    for x in p: n = n*256+int(x)\n    return n\ndef so_ip(n):\n    return \".\".join(str(n >> s & 255) for s in (24,16,8,0))"}},"Số ngẫu nhiên an toàn và token":{"H":{"task":"Viết tao_mk(n) (n>=4) dùng secrets, bảo đảm có chữ thường, hoa, số và ký tự trong \"!@#$\".","check":"for _ in range(200):\n    m=tao_mk(8); assert len(m)==8 and any(c.islower() for c in m) and any(c.isupper() for c in m) and any(c.isdigit() for c in m) and any(c in \"!@#$\" for c in m)","sol":"import secrets, string\ndef tao_mk(n):\n    nhom = [string.ascii_lowercase, string.ascii_uppercase, string.digits, \"!@#$\"]\n    kq = [secrets.choice(g) for g in nhom]\n    kq += [secrets.choice(\"\".join(nhom)) for _ in range(n-4)]\n    secrets.SystemRandom().shuffle(kq)\n    return \"\".join(kq)"},"X":{"task":"Viết class KhoMa(han): cap(user, luc) trả token; dung(token, luc) trả user nếu còn hạn và chưa dùng, ngược lại None. Kho không được lưu token thô.","check":"k=KhoMa(60); t=k.cap(\"an\",0); assert t not in str(vars(k)) and k.dung(t,59)==\"an\" and k.dung(t,59) is None and k.dung(k.cap(\"b\",0),61) is None and k.dung(\"sai\",0) is None","sol":"import secrets, hashlib\nclass KhoMa:\n    def __init__(self, han): self.han, self.d = han, {}\n    def _b(self, t): return hashlib.sha256(t.encode()).hexdigest()\n    def cap(self, user, luc):\n        t = secrets.token_urlsafe(32)\n        self.d[self._b(t)] = (user, luc+self.han)\n        return t\n    def dung(self, token, luc):\n        v = self.d.pop(self._b(token), None)\n        return v[0] if v and luc <= v[1] else None"}},"HMAC: chống sửa dữ liệu":{"H":{"task":"Viết dong_goi(khoa, du_lieu) trả chuỗi JSON_base64.chữ_ký_hex; mo(khoa, goi) trả dữ liệu hoặc None nếu bị sửa.","check":"g=dong_goi(b\"k\",{\"u\":\"an\"}); assert mo(b\"k\",g)=={\"u\":\"an\"} and mo(b\"x\",g) is None and mo(b\"k\",\"A\"+g) is None and mo(b\"k\",\"rac\") is None","sol":"import hmac, hashlib, json, base64\ndef _k(khoa, b): return hmac.new(khoa, b.encode(), hashlib.sha256).hexdigest()\ndef dong_goi(khoa, du_lieu):\n    b = base64.b64encode(json.dumps(du_lieu).encode()).decode()\n    return b+\".\"+_k(khoa,b)\ndef mo(khoa, goi):\n    b, _, s = goi.partition(\".\")\n    if not hmac.compare_digest(_k(khoa,b), s): return None\n    return json.loads(base64.b64decode(b))"},"X":{"task":"Viết nhan(khoa, goi, luc, da_thay): goi = (noi_dung, thoi_gian, nonce, chu_ky) với chữ ký HMAC-SHA256 của \"thoi_gian|nonce|noi_dung\". Chấp nhận (True) nếu chữ ký đúng, lệch giờ <=300 giây và nonce chưa có trong set da_thay (chống phát lại).","check":"import hmac,hashlib\ndef _g(t,n,nd=\"x\"): return (nd,t,n,hmac.new(b\"k\",f\"{t}|{n}|{nd}\".encode(),hashlib.sha256).hexdigest())\ns=set(); assert nhan(b\"k\",_g(1000,\"a\"),1100,s) and not nhan(b\"k\",_g(1000,\"a\"),1100,s) and not nhan(b\"k\",_g(1000,\"b\"),1301,s) and not nhan(b\"k\",(\"y\",)+_g(1000,\"c\")[1:],1000,s) and nhan(b\"k\",_g(1000,\"c\"),1000,s)","sol":"import hmac, hashlib\ndef nhan(khoa, goi, luc, da_thay):\n    nd, t, n, ky = goi\n    dung = hmac.new(khoa, f\"{t}|{n}|{nd}\".encode(), hashlib.sha256).hexdigest()\n    if not hmac.compare_digest(dung, ky) or abs(luc-t) > 300 or n in da_thay:\n        return False\n    da_thay.add(n)\n    return True"}},"Kiểm tra đầu vào và chống XSS":{"H":{"task":"Viết url_an_toan(u): chỉ chấp nhận http/https có tên máy.","check":"assert url_an_toan(\"https://a.com/x\") and not url_an_toan(\"javascript:alert(1)\") and not url_an_toan(\" JavaScript:x\") and not url_an_toan(\"http://\") and not url_an_toan(\"data:text/html,x\")","sol":"from urllib.parse import urlparse\ndef url_an_toan(u):\n    p = urlparse(u)\n    return p.scheme in (\"http\",\"https\") and bool(p.hostname)"},"X":{"task":"Viết loc_the(s): escape toàn bộ, chỉ khôi phục đúng các thẻ <b>, <\/b>, <i>, <\/i> (không thuộc tính).","check":"assert loc_the(\"<b>a<\/b><script>x<\/script>\")==\"<b>a<\/b>&lt;script&gt;x&lt;/script&gt;\" and loc_the('<b onclick=1>')==\"&lt;b onclick=1&gt;\" and loc_the(\"<i>&<\/i>\")==\"<i>&amp;<\/i>\"","sol":"import html, re\ndef loc_the(s):\n    return re.sub(r\"&lt;(/?[bi])&gt;\", r\"<\\1>\", html.escape(s))"}},"Kiểm tra file bị thay đổi":{"H":{"task":"Viết chup(ds_file) trả dict tên: sha256 hex, và doi(cu, moi) trả dict {\"them\",\"xoa\",\"sua\"} (list đã sắp).","check":"open(\"p\",\"w\").write(\"1\"); a=chup([\"p\"]); open(\"p\",\"w\").write(\"2\"); assert a!=chup([\"p\"]) and doi({\"x\":1,\"y\":2},{\"y\":3,\"z\":4})=={\"them\":[\"z\"],\"xoa\":[\"x\"],\"sua\":[\"y\"]}","sol":"import hashlib\ndef chup(ds_file):\n    return {p: hashlib.sha256(open(p,\"rb\").read()).hexdigest() for p in ds_file}\ndef doi(cu, moi):\n    return {\"them\": sorted(moi.keys()-cu.keys()), \"xoa\": sorted(cu.keys()-moi.keys()),\n            \"sua\": sorted(k for k in cu.keys()&moi.keys() if cu[k]!=moi[k])}"},"X":{"task":"Viết chuoi_log(ds) trả list (dòng, hash) với hash = sha256(hash_trước + dòng), đầu là \"\"; kiem(chuoi) trả chỉ số dòng đầu tiên bị sửa hoặc -1.","check":"c=chuoi_log([\"a\",\"b\",\"c\"]); assert kiem(c)==-1 and len(c)==3; c[1]=(\"B\",c[1][1]); assert kiem(c)==1","sol":"import hashlib\ndef _h(a, b): return hashlib.sha256((a+b).encode()).hexdigest()\ndef chuoi_log(ds):\n    kq, t = [], \"\"\n    for d in ds:\n        t = _h(t,d)\n        kq.append((d,t))\n    return kq\ndef kiem(chuoi):\n    t = \"\"\n    for i,(d,h) in enumerate(chuoi):\n        if _h(t,d) != h: return i\n        t = h\n    return -1"}},"Giới hạn đăng nhập sai":{"H":{"task":"Viết class GioiHan(toi_da, cua_so): cho(user, luc) trả True nếu được thử (tối đa toi_da lần trong cua_so giây) và ghi nhận lần đó.","check":"g=GioiHan(2,10); assert [g.cho(\"a\",t) for t in (0,1,2,11,12)]==[True,True,False,True,True] and g.cho(\"b\",2)","sol":"class GioiHan:\n    def __init__(self, toi_da, cua_so):\n        self.m, self.w, self.d = toi_da, cua_so, {}\n    def cho(self, user, luc):\n        q = [t for t in self.d.get(user,[]) if luc-t < self.w]\n        ok = len(q) < self.m\n        if ok: q.append(luc)\n        self.d[user] = q\n        return ok"},"X":{"task":"Viết khoa_tang_dan(su_kien): list (luc, dung). Sai 3 lần liên tiếp thì khóa 30 giây, lần khóa sau gấp đôi; trong lúc khóa mọi lần thử đều \"khoa\" và không tính. Trả list \"ok\"/\"sai\"/\"khoa\".","check":"assert khoa_tang_dan([(0,0),(1,0),(2,0),(10,1),(32,0),(33,0),(34,0),(64,1),(94,1)])==[\"sai\",\"sai\",\"sai\",\"khoa\",\"sai\",\"sai\",\"sai\",\"khoa\",\"ok\"]","sol":"def khoa_tang_dan(su_kien):\n    sai, den, lan, kq = 0, 0, 30, []\n    for t, dung in su_kien:\n        if t < den:\n            kq.append(\"khoa\")\n        elif dung:\n            sai, lan = 0, 30\n            kq.append(\"ok\")\n        else:\n            sai += 1\n            kq.append(\"sai\")\n            if sai == 3:\n                den, lan, sai = t+lan, lan*2, 0\n    return kq"}},"NumPy":{"H":{"task":"Viết chuan(x) chuẩn hóa từng cột ma trận NumPy về trung bình 0, độ lệch chuẩn 1.","check":"import numpy as np\nz=chuan(np.array([[1.,10],[3,30],[5,50]])); assert np.allclose(z.mean(0),0) and np.allclose(z.std(0),1)","sol":"def chuan(x):\n    return (x - x.mean(axis=0)) / x.std(axis=0)"},"X":{"task":"Viết khoang_cach(a, b) trả ma trận khoảng cách Euclid giữa mỗi hàng của a và b, không dùng vòng lặp.","check":"import numpy as np\nd=khoang_cach(np.array([[0.,0],[3,4]]),np.array([[0.,0],[3,0],[3,4]])); assert np.allclose(d,[[0,3,5],[5,4,0]])","sol":"import numpy as np\ndef khoang_cach(a, b):\n    return np.sqrt(((a[:,None,:]-b[None,:,:])**2).sum(-1))"}},"Thống kê dữ liệu":{"H":{"task":"Viết ngoai_lai(ds) trả các số cách trung bình quá 2 lần độ lệch chuẩn (statistics.pstdev).","check":"assert ngoai_lai([10,11,9,10,10,11,9,100])==[100] and ngoai_lai([1,1,1])==[]","sol":"import statistics as st\ndef ngoai_lai(ds):\n    m, s = st.mean(ds), st.pstdev(ds)\n    return [x for x in ds if abs(x-m) > 2*s]"},"X":{"task":"Viết tuong_quan(x, y) tính hệ số Pearson, không dùng numpy hay statistics.correlation.","check":"assert abs(tuong_quan([1,2,3],[2,4,6])-1)<1e-9 and abs(tuong_quan([1,2,3],[3,2,1])+1)<1e-9 and abs(tuong_quan([1,2,3,4],[1,3,2,4])-0.8)<1e-9","sol":"def tuong_quan(x, y):\n    mx, my = sum(x)/len(x), sum(y)/len(y)\n    tu = sum((a-mx)*(b-my) for a,b in zip(x,y))\n    return tu / (sum((a-mx)**2 for a in x)*sum((b-my)**2 for b in y))**0.5"}},"Hồi quy tuyến tính":{"H":{"task":"Viết khop(x, y) trả (w, b) theo công thức bình phương tối thiểu (không lặp gradient).","check":"w,b=khop([1,2,3],[3,5,7]); assert abs(w-2)<1e-9 and abs(b-1)<1e-9","sol":"def khop(x, y):\n    mx, my = sum(x)/len(x), sum(y)/len(y)\n    w = sum((a-mx)*(c-my) for a,c in zip(x,y))/sum((a-mx)**2 for a in x)\n    return w, my-w*mx"},"X":{"task":"Viết hoc(X, y) hồi quy nhiều biến bằng gradient descent với NumPy, trả (w, b); sai số hệ số < 0.01.","check":"import numpy as np\nX=np.random.RandomState(0).rand(100,3); w,b=hoc(X, X@[2,-1,3]+5); assert np.allclose(w,[2,-1,3],atol=.01) and abs(b-5)<.01","sol":"import numpy as np\ndef hoc(X, y):\n    w, b = np.zeros(X.shape[1]), 0.0\n    for _ in range(20000):\n        e = X@w+b-y\n        w -= 0.2*X.T@e/len(y)\n        b -= 0.2*e.mean()\n    return w, b"}},"Phân loại kNN":{"H":{"task":"Viết knn(data, p, k): data là list (điểm, nhãn); trả nhãn đa số của k điểm gần nhất.","check":"d=[((0,0),\"a\"),((0,1),\"a\"),((5,5),\"b\"),((6,5),\"b\"),((5,6),\"b\")]\nassert knn(d,(1,1),3)==\"a\" and knn(d,(4,4),3)==\"b\"","sol":"import math\nfrom collections import Counter\ndef knn(data, p, k):\n    gan = sorted(data, key=lambda d: math.dist(p,d[0]))[:k]\n    return Counter(n for _,n in gan).most_common(1)[0][0]"},"X":{"task":"Viết chon_k(data, cac_k): dùng leave-one-out, trả k có độ chính xác cao nhất (hòa lấy k nhỏ nhất).","check":"d=[((x,0),\"a\") for x in (0,1,2,3)]+[((1.4,0),\"b\")]+[((x,0),\"b\") for x in (10,11,12,13)]\nassert chon_k(d,[1,3,5])==3","sol":"import math\nfrom collections import Counter\ndef chon_k(data, cac_k):\n    def dung(k):\n        n = 0\n        for i,(p,nhan) in enumerate(data):\n            gan = sorted(data[:i]+data[i+1:], key=lambda d: math.dist(p,d[0]))[:k]\n            n += Counter(x for _,x in gan).most_common(1)[0][0] == nhan\n        return n\n    return min(cac_k, key=lambda k:(-dung(k), k))"}},"Mạng nơ-ron đầu tiên":{"H":{"task":"Viết softmax(ds) trả list xác suất, ổn định cả với số rất lớn.","check":"p=softmax([1000,1000]); assert p==[0.5,0.5] and abs(sum(softmax([1,2,3]))-1)<1e-9 and softmax([1,2,3])[2]>0.66","sol":"import math\ndef softmax(ds):\n    m = max(ds)\n    e = [math.exp(x-m) for x in ds]\n    s = sum(e)\n    return [x/s for x in e]"},"X":{"task":"Viết perceptron(data) học từ list ((x1,x2), 0/1) tách tuyến tính, trả hàm du_doan(x1,x2).","check":"d=[((0,0),0),((0,1),0),((1,0),0),((1,1),1)]\nf=perceptron(d); assert all(f(*x)==y for x,y in d)\nd2=[((x,y),int(2*x-y>1)) for x in range(-3,4) for y in range(-3,4)]\nf=perceptron(d2); assert all(f(*x)==y for x,y in d2)","sol":"def perceptron(data):\n    w1 = w2 = b = 0\n    for _ in range(10000):\n        sai = 0\n        for (a,c),y in data:\n            e = y-int(w1*a+w2*c+b > 0)\n            if e:\n                w1 += e*a; w2 += e*c; b += e; sai += 1\n        if not sai: break\n    return lambda a,c: int(w1*a+w2*c+b > 0)"}},"Xử lý ngôn ngữ":{"H":{"task":"Viết bow(cau_list) trả (từ_vựng đã sắp, ma trận đếm).","check":"assert bow([\"a b a\",\"c b\"])==([\"a\",\"b\",\"c\"],[[2,1,0],[0,1,1]])","sol":"def bow(cau_list):\n    tv = sorted({t for c in cau_list for t in c.split()})\n    return tv, [[c.split().count(t) for t in tv] for c in cau_list]"},"X":{"task":"Viết tfidf(docs): trả list dict từ: điểm, tf = số lần/tổng từ, idf = math.log(N/số văn bản chứa từ).","check":"import math\nr=tfidf([\"a b\",\"a c c\"]); assert r[0][\"a\"]==0 and abs(r[1][\"c\"]-2/3*math.log(2))<1e-9 and abs(r[0][\"b\"]-.5*math.log(2))<1e-9","sol":"import math\nfrom collections import Counter\ndef tfidf(docs):\n    tach = [d.split() for d in docs]\n    df = Counter(t for d in tach for t in set(d))\n    return [{t: n/len(d)*math.log(len(docs)/df[t]) for t,n in Counter(d).items()} for d in tach]"}},"pandas: bảng dữ liệu":{"H":{"task":"Viết top_lop(df) (cột lop, ten, diem) trả dict lớp: tên học sinh điểm cao nhất.","check":"import pandas as pd\nassert top_lop(pd.DataFrame({\"lop\":[\"A\",\"A\",\"B\"],\"ten\":[\"x\",\"y\",\"z\"],\"diem\":[5,9,3]}))=={\"A\":\"y\",\"B\":\"z\"}","sol":"def top_lop(df):\n    return df.loc[df.groupby(\"lop\")[\"diem\"].idxmax()].set_index(\"lop\")[\"ten\"].to_dict()"},"X":{"task":"Viết lam_sach(df): bỏ dòng trùng, điền ô diem thiếu bằng trung vị của lớp đó, sắp theo diem giảm, đánh lại chỉ số.","check":"import pandas as pd\nr=lam_sach(pd.DataFrame({\"lop\":[\"A\",\"A\",\"A\",\"A\",\"B\",\"B\"],\"ten\":[\"a\",\"b\",\"c\",\"a\",\"d\",\"e\"],\"diem\":[4,8,None,4,9,None]}))\nassert list(r[\"diem\"])==[9,9,8,6,4] and list(r.index)==[0,1,2,3,4]","sol":"def lam_sach(df):\n    df = df.drop_duplicates().copy()\n    df[\"diem\"] = df[\"diem\"].fillna(df.groupby(\"lop\")[\"diem\"].transform(\"median\"))\n    return df.sort_values(\"diem\", ascending=False).reset_index(drop=True)"}},"scikit-learn: mô hình đầu tiên":{"H":{"task":"Viết du_doan(X, y, moi) dùng KNeighborsClassifier(n_neighbors=3), trả list nhãn.","check":"assert du_doan([[0],[1],[2],[10],[11],[12]],[0,0,0,1,1,1],[[1.5],[9]])==[0,1]","sol":"from sklearn.neighbors import KNeighborsClassifier\ndef du_doan(X, y, moi):\n    return KNeighborsClassifier(n_neighbors=3).fit(X,y).predict(moi).tolist()"},"X":{"task":"Viết diem_iris() huấn luyện trên load_iris, chia test_size=0.3, random_state=0, có StandardScaler trong Pipeline; trả độ chính xác (phải > 0.9).","check":"assert 0.9 < diem_iris() <= 1","sol":"from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LogisticRegression\ndef diem_iris():\n    X,y = load_iris(return_X_y=True)\n    a,b,c,d = train_test_split(X,y,test_size=0.3,random_state=0)\n    return make_pipeline(StandardScaler(), LogisticRegression()).fit(a,c).score(b,d)"}},"Chia tập học/kiểm tra và đánh giá":{"H":{"task":"Viết do_do(that, doan) (nhãn 0/1) trả (precision, recall), mẫu số 0 thì là 0.","check":"assert do_do([1,1,0,0],[1,0,1,0])==(0.5,0.5) and do_do([0],[0])==(0,0)","sol":"def do_do(that, doan):\n    tp = sum(a==1 and b==1 for a,b in zip(that,doan))\n    p, r = sum(doan), sum(that)\n    return (tp/p if p else 0, tp/r if r else 0)"},"X":{"task":"Viết k_fold(n, k) trả list (chỉ số học, chỉ số kiểm tra), không xáo trộn; các phần kiểm tra lệch nhau tối đa 1 phần tử.","check":"r=k_fold(10,3); assert [len(t) for _,t in r]==[4,3,3] and sorted(sum((t for _,t in r),[]))==list(range(10)) and all(sorted(h+t)==list(range(10)) for h,t in r)","sol":"def k_fold(n, k):\n    kq, bd = [], 0\n    for i in range(k):\n        c = n//k + (i < n%k)\n        thu = list(range(bd, bd+c))\n        kq.append(([x for x in range(n) if x not in thu], thu))\n        bd += c\n    return kq"}},"Dự án chương 6: Lọc thư rác":{"H":{"task":"Viết hoc(data) với data là list (thư, nhãn \"rac\"/\"thuong\") trả dict nhãn: Counter từ; phan_loai(mh, thu) chọn nhãn có tổng đếm cao hơn.","check":"m=hoc([(\"qua mien phi\",\"rac\"),(\"hoc bai\",\"thuong\")]); assert phan_loai(m,\"nhan qua\")==\"rac\" and phan_loai(m,\"bai moi\")==\"thuong\"","sol":"from collections import Counter\ndef hoc(data):\n    mh = {\"rac\":Counter(), \"thuong\":Counter()}\n    for thu,n in data: mh[n].update(thu.split())\n    return mh\ndef phan_loai(mh, thu):\n    return max(mh, key=lambda n: sum(mh[n][t] for t in thu.split()))"},"X":{"task":"Viết naive_bayes(data) trả hàm phan_loai(thư): Naive Bayes có làm mịn Laplace, dùng log xác suất (không tràn số với thư rất dài).","check":"f=naive_bayes([(\"mien phi qua\",\"rac\"),(\"trung thuong lon\",\"rac\"),(\"hop nhom mai\",\"thuong\"),(\"nop bai tap\",\"thuong\")])\nassert f(\"qua mien phi \"*500)==\"rac\" and f(\"mai nop bai\")==\"thuong\"","sol":"import math\nfrom collections import Counter\ndef naive_bayes(data):\n    tu, so = {}, Counter()\n    for thu,n in data:\n        tu.setdefault(n, Counter()).update(thu.split())\n        so[n] += 1\n    V = len(set().union(*tu.values()))\n    def phan_loai(thu):\n        def diem(n):\n            tong = sum(tu[n].values())+V\n            return math.log(so[n]) + sum(math.log((tu[n][t]+1)/tong) for t in thu.split())\n        return max(tu, key=diem)\n    return phan_loai"}}};
const css=document.createElement('style');
css.textContent=`
.lv{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.lv button.on{border-color:var(--acc);background:var(--bg);font-weight:600}
#dzwin{position:fixed;z-index:50;left:50%;top:50%;transform:translate(-50%,-50%);width:min(1000px,96vw);height:min(760px,90vh);display:flex;flex-direction:column;background:#1e1e1e;border:1px solid #454545;border-radius:8px;box-shadow:0 12px 50px #000c;overflow:hidden}
#dzwin .h{display:flex;justify-content:space-between;align-items:center;padding:4px 10px;background:#323233;font-size:13px}#dzwin iframe{flex:1;border:0;width:100%}
#vsact,#vsside,#vsbar{display:none}
#work.play{grid-template-columns:48px 220px minmax(0,1fr);grid-template-rows:minmax(0,1fr) 22px;background:#1e1e1e}
#work.play #vsact{display:flex;flex-direction:column;align-items:center;gap:4px;padding-top:6px;background:#333}
#vsact button{background:none;border:0;border-left:2px solid transparent;border-radius:0;font-size:20px;width:48px;padding:6px 0}#vsact button.on{border-left-color:#fff}
#work.play #vsside{display:block;overflow:auto;background:#252526;font-size:13px}
#vsside .t{display:flex;justify-content:space-between;padding:6px 10px;color:#bbb;text-transform:uppercase;font-size:11px}
#vsside .t button{background:none;border:0;padding:0 4px}
.vf{display:flex;align-items:center;gap:6px;padding:1px 10px;cursor:pointer}.vf:hover{background:#2a2d2e}.vf.on{background:#37373d}.vf span.n{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vf button{background:none;border:0;padding:0 2px;visibility:hidden}.vf:hover button{visibility:visible}
#work.play #vsbar{display:flex;grid-column:1/-1;gap:16px;align-items:center;justify-content:flex-end;padding:0 12px;background:#007acc;color:#fff;font-size:12px}
#vsbar b{margin-right:auto;font-weight:400}
#work.play .bar{background:#252526;border-color:#1e1e1e}
#work.play #files{padding:0;gap:1px;flex-wrap:nowrap;overflow-x:auto}
#work.play #files select{margin:2px 6px}
#work.play #files button{border:0;border-radius:0;background:#2d2d2d;color:#969696;white-space:nowrap;padding:6px 12px}
#work.play #files button.on{background:#1e1e1e;color:#fff;border-top:1px solid #007acc}
#files [data-close]{margin-left:8px;opacity:.7}
#work.play #tabs2 button{border:0;background:none;text-transform:uppercase;font-size:11px;border-bottom:1px solid transparent;border-radius:0}
#work.play #tabs2 button.on{border-bottom-color:#e7e7e7}
#work.play #out{background:#1e1e1e}
@media(max-width:900px){#work.play{display:block}#work.play #vsact{display:none}#vsside{max-height:150px}}`;
document.body.append(css); /* phải đứng sau CSS của trang để ghi đè */

/* ================= BÀI TẬP 3 MỨC ================= */
const NEW={
'Đồ thị: BFS':['Cho đồ thị dạng dict như ví dụ. Viết hàm so_dinh(g, s) đếm số đỉnh đi tới được từ s (kể cả s).',
 'g={"A":["B"],"B":["A"],"C":[]}\nassert so_dinh(g,"A")==2 and so_dinh(g,"C")==1',
 'def so_dinh(g, s):\n    da, cho = {s}, [s]\n    for u in cho:\n        for v in g[u]:\n            if v not in da:\n                da.add(v)\n                cho.append(v)\n    return len(da)'],
'Đường đi ngắn nhất (Dijkstra)':['Viết hàm do_dai(g, duong) tính tổng trọng số của một đường đi (list đỉnh), g = {đỉnh: {kề: trọng số}}.',
 'g={"A":{"C":1},"C":{"B":2},"B":{}}\nassert do_dai(g,["A","C","B"])==3 and do_dai(g,["A"])==0',
 'def do_dai(g, duong):\n    return sum(g[a][b] for a, b in zip(duong, duong[1:]))']};
for(const l of L)if(NEW[l.t])[l.task,l.check,l.sol]=NEW[l.t];
const NAME={M:'🟢 Trung bình',H:'🟠 Khó',X:'🔴 Cực khó'};
let lv='M';
const ex=()=>lv==='M'?L[cur]:(BT[L[cur].t]||{})[lv]||L[cur];
const key=()=>L[cur].id+(lv==='M'?'':lv);
const starter=()=>lv==='M'?L[cur].code:'# '+NAME[lv].slice(3)+': '+ex().task+'\n\n';
const code=()=>codes[key()]??starter();
const oView=view;view=v=>{$('dzwin')?.remove();lv='M';oView(v)};
const oSave=save;save=()=>{if(mode!=='learn')return oSave();codes[key()]=getCode();store.set('codes',codes)};
const oSide=side;side=()=>{oSide();
 const total=L.reduce((n,l)=>n+1+Object.keys(BT[l.t]||{}).length,0);
 $('prog').textContent=`Hoàn thành ${Object.keys(done).length}/${total} bài tập`;
 if(mode!=='lang')for(const b of $('side').querySelectorAll('button[data-i]')){const l=L[+b.dataset.i];
  b.append(' '+['H','X'].map(k=>done[l.id+k]?'★':'').join(''))}};
const oLesson=lesson;lesson=()=>{oLesson();if(mode!=='learn')return;
 const box=$('lesson').querySelector('details')?.parentElement;if(!box)return;const e=ex();
 box.innerHTML=`<h3>✏️ Bài tập</h3><div class="lv">${Object.keys(NAME).map(k=>`<button data-lv="${k}" class="${k===lv?'on':''}">${NAME[k]}${done[L[cur].id+(k==='M'?'':k)]?' ✅':''}</button>`).join('')}</div>${esc(e.task)}<p class="d">Viết vào khung code rồi bấm “✔ Chấm bài”.</p><details><summary>Xem đáp án (thử tự làm trước)</summary><pre>${esc(e.sol)}</pre></details>`};
$('lesson').addEventListener('click',e=>{const k=e.target.dataset.lv;if(!k||mode!=='learn')return;if(busy)stop();
 lv=k;const top=$('lesson').scrollTop;lesson();$('lesson').scrollTop=top;setCode(code())});
const oOpen=open;open=i=>{lv='M';oOpen(i)};
const oFinish=finish;finish=r=>{const job=busy;oFinish(r);if(job&&r.passed===true&&mode==='learn'){const top=$('lesson').scrollTop;lesson();$('lesson').scrollTop=top}};
const oReset=$('reset').onclick;let armedAt=0;
$('reset').onclick=()=>{if(mode!=='learn')return oReset();if(Date.now()-armedAt>3000){armedAt=Date.now();$('status').textContent='Bấm lần nữa để thay code đang viết';return}armedAt=0;setCode(starter());save()};

/* ================= CHẠY PYGAME, TURTLE, MATPLOTLIB, THƯ VIỆN PYPI ================= */
const TURTLE=R`
import js, math
_cv = js.document.getElementById("turtle")
_cx = _cv.getContext("2d")
_mode = 1.0

def _size(w, h):
    _cv.width, _cv.height = int(w), int(h)
    _cv.style.display = "block"
    _cv.style.background = _bg

_bg = "white"
_size(600, 500)

def _col(*c):
    if len(c) == 1:
        c = c[0]
    if isinstance(c, str):
        return c
    k = 255 if _mode == 1.0 else 1
    return "rgb(%d,%d,%d)" % tuple(int(x * k) for x in c)

class Turtle:
    def __init__(self, *a, **k):
        self._x = self._y = self._h = 0.0
        self._down, self._w = True, 1
        self._pen = self._fc = "black"
        self._fill = None
        self._segs = []

    def _xy(self, x, y):
        return _cv.width / 2 + x, _cv.height / 2 - y

    def _line(self, a, b, col, w):
        _cx.beginPath()
        _cx.strokeStyle, _cx.lineWidth, _cx.lineCap = col, w, "round"
        _cx.moveTo(*self._xy(*a))
        _cx.lineTo(*self._xy(*b))
        _cx.stroke()

    def goto(self, x, y=None):
        if y is None:
            x, y = x
        a, b = (self._x, self._y), (float(x), float(y))
        if self._down:
            self._line(a, b, self._pen, self._w)
        if self._fill is not None:
            self._fill.append(b)
            if self._down:
                self._segs.append((a, b, self._pen, self._w))
        self._x, self._y = b

    def forward(self, d):
        r = math.radians(self._h)
        self.goto(self._x + d * math.cos(r), self._y + d * math.sin(r))

    def backward(self, d):
        self.forward(-d)

    def left(self, a):
        self._h = (self._h + a) % 360

    def right(self, a):
        self.left(-a)

    def setheading(self, a):
        self._h = a % 360

    def heading(self):
        return self._h

    def position(self):
        return (self._x, self._y)

    def xcor(self):
        return self._x

    def ycor(self):
        return self._y

    def setx(self, x):
        self.goto(x, self._y)

    def sety(self, y):
        self.goto(self._x, y)

    def home(self):
        self.goto(0, 0)
        self._h = 0

    def distance(self, x, y=None):
        if y is None:
            x, y = x.position() if hasattr(x, "position") else x
        return math.hypot(x - self._x, y - self._y)

    def penup(self):
        self._down = False

    def pendown(self):
        self._down = True

    def pensize(self, w=None):
        if w is None:
            return self._w
        self._w = w

    def pencolor(self, *c):
        if not c:
            return self._pen
        self._pen = _col(*c)

    def fillcolor(self, *c):
        if not c:
            return self._fc
        self._fc = _col(*c)

    def color(self, *c):
        if len(c) == 2:
            self.pencolor(c[0])
            self.fillcolor(c[1])
        elif c:
            self.pencolor(*c)
            self.fillcolor(*c)

    def begin_fill(self):
        self._fill, self._segs = [(self._x, self._y)], []

    def end_fill(self):
        if self._fill:
            _cx.beginPath()
            _cx.fillStyle = self._fc
            _cx.moveTo(*self._xy(*self._fill[0]))
            for p in self._fill[1:]:
                _cx.lineTo(*self._xy(*p))
            _cx.fill("evenodd")
            for s in self._segs:
                self._line(*s)
        self._fill = None

    def circle(self, r, extent=360, steps=None):
        n = steps or max(8, int(abs(extent) / 6))
        w = extent / n
        d = 2 * abs(r) * math.sin(math.radians(abs(w)) / 2)
        if r < 0:
            w = -w
        self.left(w / 2)
        for _ in range(n):
            self.forward(d)
            self.left(w)
        self.right(w / 2)

    def dot(self, size=None, *c):
        _cx.beginPath()
        _cx.fillStyle = _col(*c) if c else self._pen
        x, y = self._xy(self._x, self._y)
        _cx.arc(x, y, (size or max(self._w + 4, self._w * 2)) / 2, 0, 2 * math.pi)
        _cx.fill()

    def write(self, text, move=False, align="left", font=("Arial", 8, "normal")):
        _cx.fillStyle = self._pen
        _cx.textAlign = align
        _cx.font = "%dpx %s" % (font[1] * 4 // 3, font[0])
        _cx.fillText(str(text), *self._xy(self._x, self._y))

    def clear(self):
        _cx.clearRect(0, 0, _cv.width, _cv.height)

    def reset(self):
        self.clear()
        self.__init__()

    def speed(self, *a): pass
    def hideturtle(self): pass
    def showturtle(self): pass
    def shape(self, *a): pass
    def shapesize(self, *a, **k): pass
    def stamp(self): pass

    fd = forward
    bk = back = backward
    lt = left
    rt = right
    seth = setheading
    setpos = setposition = goto
    pos = position
    pu = up = penup
    pd = down = pendown
    width = pensize
    ht = hideturtle
    st = showturtle

class _Screen:
    def bgcolor(self, *c):
        global _bg
        _bg = _col(*c)
        _cv.style.background = _bg
    def setup(self, width=600, height=500, *a, **k):
        _size(width if width > 1 else 600, height if height > 1 else 500)
    screensize = setup
    def colormode(self, m):
        global _mode
        _mode = m
    def title(self, t): js.document.title = t
    def tracer(self, *a): pass
    def update(self): pass
    def mainloop(self): pass
    def exitonclick(self): pass
    def bye(self): pass

_screen = _Screen()
def Screen():
    return _screen
Pen = RawTurtle = Turtle
_t = Turtle()

def _bind(obj, name):
    globals()[name] = getattr(obj, name)

for _n in dir(Turtle):
    if not _n.startswith("_"):
        _bind(_t, _n)
for _n in ("bgcolor", "setup", "screensize", "colormode", "title", "tracer", "update", "mainloop", "exitonclick", "bye"):
    _bind(_screen, _n)
done = mainloop
`;

const RUNNER=R`
import ast, asyncio, builtins, sys, time, inspect, os, base64, io, traceback, importlib.util
import js

_last = [time.perf_counter()]
_ticks = {}

async def dz_sleep(s):
    await asyncio.sleep(max(0, s))
    _last[0] = time.perf_counter()

async def dz_frame():
    if time.perf_counter() - _last[0] > 0.012:
        await dz_sleep(0.001)

async def dz_show(value):
    await dz_sleep(0.001)
    return value

async def dz_delay(ms):
    await dz_sleep(ms / 1000)
    return int(ms)

async def dz_tick(tick, fps=0):
    key = id(tick.__self__)
    wait = 1 / fps - (time.perf_counter() - _ticks.get(key, 0)) if fps else 0
    await dz_sleep(max(wait, 0.001))
    _ticks[key] = time.perf_counter()
    return tick()

async def dz_aw(v):
    return (await v) if inspect.isawaitable(v) else v

def _dotted(f):
    parts = []
    while isinstance(f, ast.Attribute):
        parts.append(f.attr)
        f = f.value
    if isinstance(f, ast.Name):
        parts.append(f.id)
    return ".".join(reversed(parts))

def _name(f):
    return f.attr if isinstance(f, ast.Attribute) else getattr(f, "id", "")

def _kind(call, sleeps):
    d = _dotted(call.func)
    if isinstance(call.func, ast.Attribute) and call.func.attr in ("tick", "tick_busy_loop"):
        return "tick"
    if d == "time.sleep" or d in sleeps:
        return "sleep"
    if d.endswith("time.delay") or d.endswith("time.wait"):
        return "delay"
    if d.endswith("display.flip") or d.endswith("display.update"):
        return "show"

def _walk_own(node):
    for c in ast.iter_child_nodes(node):
        if not isinstance(c, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef, ast.Lambda)):
            yield c
            yield from _walk_own(c)

def _find_async(trees):
    funcs = []
    for t in trees:
        for n in ast.walk(t):
            if isinstance(n, ast.AsyncFunctionDef):
                funcs.append(n)
            elif isinstance(n, ast.FunctionDef) and not n.name.startswith("__"):
                if not any(isinstance(x, (ast.Yield, ast.YieldFrom)) for x in _walk_own(n)):
                    funcs.append(n)
    names = {f.name for f in funcs if isinstance(f, ast.AsyncFunctionDef)}
    chosen = set()
    changed = True
    while changed:
        changed = False
        for f in funcs:
            if id(f) in chosen:
                continue
            for x in _walk_own(f):
                if isinstance(x, ast.While) or (isinstance(x, ast.Call) and (_kind(x, {"sleep"}) or _name(x.func) in names)):
                    chosen.add(id(f))
                    names.add(f.name)
                    changed = True
                    break
    return chosen, names

def _call(fn, *args):
    return ast.Await(value=ast.Call(func=ast.Name(id=fn, ctx=ast.Load()), args=list(args), keywords=[]))

class _Async(ast.NodeTransformer):
    def __init__(self, chosen, names, sleeps):
        self.chosen, self.names, self.sleeps = chosen, names, sleeps
        self.ok = True

    def _scope(self, node, ok):
        old, self.ok = self.ok, ok
        self.generic_visit(node)
        self.ok = old
        return node

    def visit_ClassDef(self, n):
        return self._scope(n, False)

    def visit_Lambda(self, n):
        return self._scope(n, False)

    def visit_GeneratorExp(self, n):
        return self._scope(n, False)

    def visit_AsyncFunctionDef(self, n):
        return self._scope(n, True)

    def visit_FunctionDef(self, n):
        if id(n) not in self.chosen:
            return self._scope(n, False)
        self._scope(n, True)
        return ast.copy_location(ast.AsyncFunctionDef(**{k: getattr(n, k, None) for k in n._fields}), n)

    def visit_While(self, n):
        self.generic_visit(n)
        if self.ok:
            n.body.insert(0, ast.copy_location(ast.Expr(value=_call("dz_frame")), n))
        return n

    def visit_Call(self, n):
        kind, name = _kind(n, self.sleeps), _name(n.func)
        dotted = _dotted(n.func)
        self.generic_visit(n)
        if not self.ok:
            return n
        if dotted == "asyncio.run" and n.args:
            new = ast.Await(value=n.args[0])
        elif kind == "tick":
            n.func.attr = "tick"
            new = _call("dz_tick", n.func, *n.args)
        elif kind == "sleep":
            new = _call("dz_sleep", *n.args)
        elif kind == "delay":
            new = _call("dz_delay", *n.args)
        elif kind == "show":
            new = _call("dz_show", n)
        elif name in self.names:
            new = _call("dz_aw", n)
        else:
            return n
        return ast.copy_location(new, n)

def transform(sources):
    trees = {k: ast.parse(v, k) for k, v in sources.items()}
    chosen, names = _find_async(trees.values())
    out = {}
    for k, t in trees.items():
        sleeps = {a.asname or a.name for n in ast.walk(t) if isinstance(n, ast.ImportFrom) and n.module == "time" for a in n.names if a.name == "sleep"}
        out[k] = ast.fix_missing_locations(_Async(chosen, names, sleeps).visit(t))
    return out

_helpers = dict(dz_sleep=dz_sleep, dz_frame=dz_frame, dz_show=dz_show, dz_delay=dz_delay, dz_tick=dz_tick, dz_aw=dz_aw)
`;

const BOOT=R`
import os, sys, io, base64, builtins, ast, traceback, importlib.util
async def _main(src, main, game):
    builtins.__dict__.update(_helpers)
    def inp(prompt=""):
        v = js.prompt(str(prompt))
        if v is None:
            raise KeyboardInterrupt("Đã hủy nhập")
        print(str(prompt) + v)
        return v
    builtins.input = inp
    import warnings
    warnings.filterwarnings("ignore", message="no fc_cache")
    sys.argv = [main]
    sys.path.insert(0, os.getcwd())
    def figures():
        plt = sys.modules.get("matplotlib.pyplot")
        if plt:
            for i in plt.get_fignums():
                b = io.BytesIO()
                plt.figure(i).savefig(b, format="png", bbox_inches="tight")
                js.addImage("data:image/png;base64," + base64.b64encode(b.getvalue()).decode())
            plt.close("all")
    if importlib.util.find_spec("matplotlib"):
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
        plt.show = lambda *a, **k: figures()
    try:
        if game:
            py = {k: v for k, v in src.items() if k.endswith(".py")}
            trees = transform(py)
            mods = [k for k in py if k != main]
            # module phụ: chạy bản đã chuyển đổi và đưa vào sys.modules
            import types
            class Finder:
                def find_spec(self, name, path=None, target=None):
                    if name + ".py" in mods:
                        return importlib.util.spec_from_loader(name, self)
                def create_module(self, spec):
                    return None
                def exec_module(self, m):
                    exec(compile(trees[m.__name__ + ".py"], m.__name__ + ".py", "exec"), m.__dict__)
            sys.meta_path.insert(0, Finder())
            tree = trees[main]
        else:
            tree = src[main]
        code = compile(tree, main, "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
        co = eval(code, {"__name__": "__main__", "__file__": main})
        if co is not None:
            await co
        figures()
        return None
    except SystemExit:
        return None
    except BaseException as e:
        line = getattr(e, "lineno", None) if isinstance(e, SyntaxError) else None
        for f in traceback.extract_tb(e.__traceback__):
            if f.filename == main:
                line = f.lineno
        return [type(e).__name__, str(e), line or 1]
    finally:
        sys.stdout.flush()
`;

const FRAME=`<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:8px;background:#1e1e1e;color:#ddd;font:13px/1.5 Consolas,monospace}canvas{display:none;max-width:100%!important;height:auto!important;margin:0 auto 8px}img{max-width:100%;background:#fff;display:block;margin:6px 0}pre{white-space:pre-wrap;margin:0}</style>
<div id="st">Đang tải Python…</div><canvas id="canvas" tabindex="0"></canvas><canvas id="turtle"></canvas><div id="img"></div><pre id="log"></pre>
<script>
const st=t=>document.getElementById('st').textContent=t, up=m=>parent.postMessage(m,'*');
const log=s=>{const l=document.getElementById('log');if(l.textContent.length<50000)l.textContent+=s+'\\n'};
window.addImage=u=>{const i=new Image();i.src=u;document.getElementById('img').append(i)};
onmessage=async({data:d})=>{if(!d||!d.dz)return;
 try{
  await new Promise((ok,no)=>{const s=document.createElement('script');s.src=d.base+'pyodide.js';s.onload=ok;s.onerror=()=>no(new Error('Không tải được Python, kiểm tra mạng'));document.head.append(s)});
  const py=await loadPyodide({indexURL:d.base});
  py.setStdout({batched:log});py.setStderr({batched:log});
  const cv=document.getElementById('canvas');
  if(d.game){py.canvas.setCanvas2D(cv);py._api._skip_unwind_fatal_error=true}
  for(const [n,s] of Object.entries(d.files))if(!n.includes('/'))py.FS.writeFile(n,s);
  if(d.turtle)py.FS.writeFile('turtle.py',d.turtle);
  st('Đang cài thư viện…');
  const all=Object.entries(d.files).filter(([n])=>n.endsWith('.py')).map(x=>x[1]).join('\\n');
  for(const n of d.imports){const one='import '+n;await py.loadPackagesFromImports(one)}
  const missing=py.runPython('import importlib.util,sys,os\\nsys.path.insert(0,os.getcwd())\\nimportlib.invalidate_caches()\\n[n for n in '+JSON.stringify(d.imports)+' if not importlib.util.find_spec(n)]').toJs();
  const PIP={bs4:'beautifulsoup4',yaml:'pyyaml',dateutil:'python-dateutil',docx:'python-docx',pptx:'python-pptx',serial:'pyserial',dotenv:'python-dotenv',jose:'python-jose',jwt:'pyjwt',markdown_it:'markdown-it-py',git:'GitPython'};
  if(missing.length||d.imports.includes('requests')){await py.loadPackage('micropip');const mp=py.pyimport('micropip');
   for(const n of missing){try{await mp.install(PIP[n]||n)}catch(e){log('⚠ Không cài được "'+n+'" trong trình duyệt. Thư viện này cần chạy trên máy thật.')}}
   if(d.imports.includes('requests')){try{await mp.install(['requests','pyodide-http']);py.runPython('import pyodide_http; pyodide_http.patch_all()')}catch(e){}}}
  st(d.game?'Bấm vào khung game để dùng bàn phím.':'');
  if(d.game){cv.style.display='block';cv.onclick=()=>cv.focus();cv.focus()}
  py.runPython(d.runner);py.runPython(d.boot);
  const main=py.globals.get('_main'),src=py.toPy(d.files);
  const r=await main(src,d.main,d.game);
  if(r){const [type,msg,line]=r.toJs();log('✖ Dòng '+line+' - '+type+': '+msg);up({dzerr:{type,msg,line}})}
  else st('✓ Chạy xong.');
  up({dzdone:1});
 }catch(e){st('✖ '+(e.message||e));up({dzdone:1})}
};
up({dzready:1});
<\/script>`;

const STD=new Set(('__future__ abc argparse array ast asyncio atexit base64 bisect builtins bz2 calendar cmath code codecs collections colorsys concurrent configparser contextlib copy csv ctypes dataclasses datetime decimal difflib dis email enum errno fractions functools gc getpass gettext glob graphlib gzip hashlib heapq hmac html http importlib inspect io ipaddress itertools json keyword linecache locale logging lzma math mimetypes numbers operator os pathlib pickle pkgutil platform pprint queue random re reprlib secrets select shlex shutil signal socket sqlite3 ssl stat statistics string struct subprocess sys tempfile textwrap threading time timeit tokenize traceback tracemalloc types typing unicodedata unittest urllib uuid warnings weakref xml zipfile zlib zoneinfo numpy pandas sklearn scipy sympy PIL').split(' '));
function imports(src){const out=new Set();
 for(const m of src.matchAll(/^[ \t]*(?:from[ \t]+([A-Za-z_]\w*)[\w.]*[ \t]+import|import[ \t]+([^\n#;]+))/gm))
  for(const p of (m[1]||m[2]).split(',')){const n=p.trim().split(/[ .]/)[0];if(n)out.add(n)}
 return [...out]}
/* Trả null nếu chạy được bằng khung thường, ngược lại trả thông tin để mở cửa sổ */
const DYN=new Set('aiohttp aiosqlite alembic annotated_types anyio arrow attrs backoff bcrypt bs4 cachetools certifi cffi charset_normalizer click colorama cryptography dateutil dotenv fastapi faker feedparser flask git h11 httpcore httpx idna jinja2 jose jwt loguru lxml markdown_it markupsafe matplotlib msgpack multidict numpy orjson packaging pandas paramiko passlib pendulum PIL psutil pydantic pygame pygments pymysql pytest requests scipy sklearn sqlalchemy sympy tqdm yaml networkx rich tabulate'.split(' '));
function plan(src,all){
 const local=n=>n+'.py' in all, seen=new Set(), queue=[src], ext=new Set();let special=false;
 while(queue.length)for(const n of imports(queue.pop())){
  if(local(n)){special=true;if(!seen.has(n)){seen.add(n);queue.push(all[n+'.py'])}}else ext.add(n)}
 /* thư viện gọi bằng tên chuỗi: __import__("x"), importlib.import_module(name) */
 if(/__import__\s*\(|import_module\s*\(/.test(src))for(const m of src.matchAll(/["']([A-Za-z_]\w*)["']/g))if(DYN.has(m[1])){ext.add(m[1]);special=true}
 const list=[...ext];
 if(!special&&list.every(n=>STD.has(n)))return null;
 return{imports:list.filter(n=>n!=='turtle'),game:list.includes('pygame'),turtle:list.includes('turtle')}}

let frame=null,listener=null;
function closeWin(){$('dzwin')?.remove();if(listener)removeEventListener('message',listener);frame=listener=null}
function openWin(src,name,all,p){
 closeWin();
 const w=document.createElement('div');w.id='dzwin';w.innerHTML=`<div class="h"><span>▶ ${esc(name)}</span><button id="dzx">✕ Đóng / Dừng</button></div>`;
 frame=document.createElement('iframe');frame.sandbox='allow-scripts allow-modals';frame.title='Cửa sổ chạy chương trình';frame.srcdoc=FRAME;
 w.append(frame);document.body.append(w);$('dzx').onclick=closeWin;
 listener=e=>{if(!frame||e.source!==frame.contentWindow)return;const d=e.data||{};
  if(d.dzready)frame.contentWindow.postMessage({dz:1,base:'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',main:name,files:{...all,[name]:src},runner:RUNNER,boot:BOOT,turtle:p.turtle?TURTLE:null,imports:p.imports,game:p.game},'*');
  if(d.dzerr){markers([d.dzerr]);term(`<span class="e">✖ Dòng ${+d.dzerr.line} - ${esc(d.dzerr.type)}: ${esc(d.dzerr.msg)}</span>\n<span class="w">👉 ${esc(help(d.dzerr.type,d.dzerr.msg))}</span>`)}
  if(d.dzdone)$('status').textContent='Đã chạy xong'};
 addEventListener('message',listener);
}

const oRun=run;run=(grade,again)=>{
 if(mode==='lang'||(mode==='play'&&!file.endsWith('.py'))||again)return oRun(grade,again);
 if(grade){if(mode!=='learn')return;
  return oRun(true,{src:getCode(),inputs:[],seed:Math.floor(Math.random()*1e9),check:ex().check,lesson:key()})}
 const src=getCode(),name=mode==='play'?file:'main.py',all=mode==='play'?files:{},p=plan(src,all);
 if(!p){closeWin();return oRun(false)}
 markers([]);term('<span class="d">Chương trình đang chạy trong cửa sổ riêng.</span>');openWin(src,name,all,p);
};
const oStop=stop;stop=msg=>{closeWin();oStop(msg)};$('stop').onclick=()=>stop();

/* ================= GIAO DIỆN VS CODE ================= */
const SAMPLE={
'game.py':'import pygame\npygame.init()\nman = pygame.display.set_mode((600, 400))\nclock = pygame.time.Clock()\nx, y = 300, 200\n\nchay = True\nwhile chay:\n    for e in pygame.event.get():\n        if e.type == pygame.QUIT:\n            chay = False\n    phim = pygame.key.get_pressed()\n    x += (phim[pygame.K_RIGHT] - phim[pygame.K_LEFT]) * 5\n    y += (phim[pygame.K_DOWN] - phim[pygame.K_UP]) * 5\n    man.fill((20, 20, 40))\n    pygame.draw.circle(man, (80, 200, 255), (x, y), 25)\n    pygame.display.flip()\n    clock.tick(60)\npygame.quit()\n',
'rua.py':'import turtle\n\nt = turtle.Turtle()\nt.color("tomato", "gold")\nt.begin_fill()\nfor i in range(5):\n    t.forward(200)\n    t.right(144)\nt.end_fill()\nturtle.done()\n',
'bieu_do.py':'import matplotlib.pyplot as plt\n\nplt.plot([1, 2, 3, 4], [1, 4, 9, 16], marker="o")\nplt.title("Bình phương")\nplt.show()\n'};
if(!store.get('mau',0)){for(const [n,s] of Object.entries(SAMPLE))files[n]??=s;store.set('files',files);store.set('mau',1)}
let tabs=store.get('tabs',[file]);
const ICON={py:'🐍',html:'🌐',css:'🎨',js:'🟨',c:'🇨',cpp:'➕',cs:'♯',java:'☕',rs:'🦀',sql:'🗄️',php:'🐘',go:'🐹',txt:'📄',json:'🔧'};
const icon=n=>ICON[n.split('.').pop()]||'📄';
const mk=(tag,id)=>{const e=document.createElement(tag);e.id=id;return e};
const act=mk('div','vsact'),sb=mk('div','vsside'),bar=mk('div','vsbar');
$('work').prepend(act,sb);$('work').append(bar);
act.innerHTML='<button class="on" data-a="ex" title="Explorer" aria-label="Explorer">📁</button><button data-a="find" title="Tìm (Ctrl+F)" aria-label="Tìm">🔍</button><button data-a="run" title="Chạy" aria-label="Chạy">▶️</button><button data-a="cmd" title="Bảng lệnh (F1)" aria-label="Bảng lệnh">⚙️</button>';
bar.innerHTML='<b>⚡ Python (trình duyệt)</b><span id="vspos">Ln 1, Col 1</span><span>Spaces: 4</span><span>UTF-8</span><span id="vslang">Python</span>';
const command=()=>{ed?.focus();ed?.trigger('ui','editor.action.quickCommand',null)};
act.onclick=e=>{const a=e.target.dataset.a;if(a==='find'){ed?.focus();ed?.trigger('ui','actions.find',null)}if(a==='run')$('run').click();if(a==='cmd')command();if(a==='ex')sb.hidden=!sb.hidden};

function show_file(n){if(busy)stop();file=n;if(!tabs.includes(n))tabs.push(n);fileBar();setCode(files[n])}
function ask(msg,old){const n=(prompt(msg,old)||'').trim();if(!n||n===old)return null;
 if(!/^[\p{L}\p{N}_. -]+$/u.test(n)||n in files||n==='__proto__'){alert('Tên không hợp lệ hoặc đã có.');return null}return n}
sb.onclick=e=>{const b=e.target.closest('[data-op]');if(!b)return;const {op,n}=b.dataset;
 if(op==='open')return show_file(n);
 if(op==='new'){const m=ask('Tên file mới (ví dụ game.py):','');if(m){files[m]='';store.set('files',files);show_file(m)}return}
 if(op==='ren'){const m=ask('Đổi tên:',n);if(!m)return;files[m]=files[n];delete files[n];tabs=tabs.map(t=>t===n?m:t);store.set('files',files);show_file(file===n?m:file);return}
 if(op==='del'){if(Object.keys(files).length<2)return alert('Cần giữ ít nhất một file.');if(!confirm('Xóa '+n+'?'))return;delete files[n];tabs=tabs.filter(t=>t!==n);store.set('files',files);show_file(file===n?(tabs[0]||Object.keys(files)[0]):file)}};
function explorer(){
 sb.innerHTML='<div class="t"><span>Explorer</span><button data-op="new" title="File mới" aria-label="File mới">📄➕</button></div>'+Object.keys(files).sort().map(n=>`<div class="vf ${n===file?'on':''}" data-op="open" data-n="${esc(n)}">${icon(n)}<span class="n">${esc(n)}</span><button data-op="ren" data-n="${esc(n)}" title="Đổi tên" aria-label="Đổi tên">✎</button><button data-op="del" data-n="${esc(n)}" title="Xóa" aria-label="Xóa">🗑</button></div>`).join('')}
const oBar=fileBar;fileBar=()=>{oBar();if(mode!=='play')return;
 tabs=tabs.filter(t=>t in files);if(!tabs.includes(file))tabs.push(file);store.set('tabs',tabs);
 for(const b of $('files').querySelectorAll('button[data-f]')){const n=b.dataset.f;
  if(!tabs.includes(n)){b.remove();continue}
  b.textContent=icon(n)+' '+n;const x=document.createElement('span');x.textContent='×';x.dataset.close=n;b.append(x)}
 explorer();$('vslang').textContent=$('files').querySelector('select')?.selectedOptions[0]?.text||'Python'};
$('files').addEventListener('click',e=>{const n=e.target.dataset.close;if(!n||tabs.length<2)return;tabs=tabs.filter(t=>t!==n);show_file(file===n?tabs[tabs.length-1]:file)});

const b=$('nav').querySelector('[data-v=play]');if(b)b.textContent='💻 VS Code';

let tries=0;const wait=setInterval(()=>{if(++tries>100)clearInterval(wait);if(!ed)return;clearInterval(wait);
 ed.updateOptions({minimap:{enabled:true},'bracketPairColorization.enabled':true,guides:{bracketPairs:true,indentation:true},stickyScroll:{enabled:true},smoothScrolling:true,cursorBlinking:'smooth',cursorSmoothCaretAnimation:'on',mouseWheelZoom:true,formatOnPaste:true,linkedEditing:true});
 ed.onDidChangeCursorPosition(e=>$('vspos').textContent=`Ln ${e.position.lineNumber}, Col ${e.position.column}`);
 const K=monaco.KeyMod,C=monaco.KeyCode;
 ed.addAction({id:'dz.run',label:'Run Python File (Chạy)',keybindings:[C.F5],run:()=>$('run').click()});
 ed.addAction({id:'dz.save',label:'File: Save (Lưu)',keybindings:[K.CtrlCmd|C.KeyS],run:()=>{save();$('status').textContent='Đã lưu ✓'}});
 ed.addAction({id:'dz.cmd',label:'Show All Commands',keybindings:[K.CtrlCmd|K.Shift|C.KeyP],run:command});
},200);

/* ================= CHẠY C, C++, C#, JAVA, RUST, GO, PHP, SQL NGAY TRÊN WEB ================= */
const WB='https://wandbox.org/api/';
const WLANG={c:'C',cpp:'C++',cs:'C#',java:'Java',rs:'Rust',rust:'Rust',go:'Go',php:'PHP'};
const curLang=()=>{if(mode==='lang')return lk;if(mode!=='play')return null;const e=file.split('.').pop();return e==='sql'||WLANG[e]?e:null};
let wbList=null,aborter=null;
async function compiler(lang,signal){
 if(!wbList){const r=await fetch(WB+'list.json',{signal});if(!r.ok)throw new Error('HTTP '+r.status);wbList=await r.json()}
 let c=wbList.filter(x=>x.language===lang);
 const stable=c.filter(x=>!x.name.includes('head'));if(stable.length)c=stable;
 const prefer={'C':/^gcc/,'C++':/^gcc/,'C#':/^dotnet/}[lang];
 if(prefer&&c.some(x=>prefer.test(x.name)))c=c.filter(x=>prefer.test(x.name));
 c.sort((a,b)=>b.name.localeCompare(a.name,undefined,{numeric:true}));
 if(!c.length)throw new Error('Không có trình biên dịch '+lang);
 return c[0]}
const sqlScript=src=>`import sqlite3
src = ${JSON.stringify(src)}
db = sqlite3.connect(":memory:")
if "create table" not in src.lower():
    db.executescript("create table hs(ten text, diem int); insert into hs values('An',9),('Binh',6),('Chi',4);")
    print("(Đã tạo sẵn bảng hs gồm An 9, Binh 6, Chi 4)")
buf = ""
for part in src.split(";"):
    buf += part + ";"
    if not sqlite3.complete_statement(buf):
        continue
    if buf.strip(" \\n\\r\\t;"):
        cur = db.execute(buf)
        if cur.description:
            print(" | ".join(c[0] for c in cur.description))
            for row in cur:
                print(" | ".join(str(v) for v in row))
        elif cur.rowcount >= 0:
            print("OK,", cur.rowcount, "dòng bị ảnh hưởng")
    buf = ""
`;
async function runRemote(k){
 let src=getCode();
 if(k==='sql'){if(busy)stop();busy={src:sqlScript(src),inputs:[],seed:1,check:'',lesson:-1,out:''};
  term('<span class="d">'+(ready?'Đang chạy…':'Đang tải Python, chạy ngay khi xong…')+'</span>');
  worker.postMessage({k:'run',src:busy.src,inputs:[],seed:1,check:''});return}
 const lang=WLANG[k],errs=checkC(src,k==='rs'?'rust':k);markers(errs);
 let stdin='';
 if(/scanf|fgets\s*\(.*stdin|cin\s*>>|getline\s*\(\s*cin|Console\.Read|Scanner|System\.in|read_line|fmt\.Scan|STDIN/.test(src)){
  const v=prompt('Chương trình cần nhập dữ liệu. Gõ tất cả dữ liệu, cách nhau bằng dấu cách:','');if(v===null)return;stdin=v}
 if(lang==='Java')src=src.replace(/\bpublic\s+(?=((final|abstract)\s+)?(class|interface|enum|record)\b)/g,'');
 aborter?.abort();const ab=aborter=new AbortController(),timer=setTimeout(()=>ab.abort('t'),60000);
 term(`<span class="d">Đang biên dịch và chạy ${lang}…</span>`);
 try{
  const c=await compiler(lang,ab.signal);
  const body={compiler:c.name,code:src,stdin};
  const opt={'C++':'-std=c++17','Rust':'--edition=2021'}[lang];
  if(opt&&c['compiler-option-raw'])body['compiler-option-raw']=opt;
  const r=await fetch(WB+'compile.json',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:ab.signal});
  if(!r.ok)throw new Error(r.status===429?'Bạn chạy quá nhanh, đợi một chút rồi thử lại':'HTTP '+r.status);
  const d=await r.json();
  let h='';
  if(d.compiler_error||d.compiler_output)h+=`<span class="${d.status==='0'?'w':'e'}">${esc((d.compiler_output||'')+(d.compiler_error||''))}</span>\n`;
  h+=esc(d.program_output||'');
  if(d.program_error)h+=`<span class="e">${esc(d.program_error)}</span>`;
  if(d.signal)h+=`\n<span class="w">Chương trình bị dừng: ${esc(d.signal)}</span>`;
  term((h||'<span class="d">Chạy xong, không có gì được in ra.</span>')+`\n<span class="d">— ${esc(c.name)}, mã thoát ${esc(d.status??'?')} —</span>`);
 }catch(e){
  if(ab.signal.aborted&&ab.signal.reason!=='t')return;
  term(`<span class="e">Không chạy được: ${esc(ab.signal.aborted?'quá 60 giây':e.message)}</span>\n<span class="d">Máy chủ biên dịch (wandbox.org) có thể đang bận hoặc bị mạng chặn. Thử lại sau.</span>`);
 }finally{clearTimeout(timer)}
}
const prevRun=run;run=(grade,again)=>{const k=curLang();if(k&&!again&&!['html','css','js'].includes(k)){if(!grade){closeWin();runRemote(k)}return}return prevRun(grade,again)};
const prevStop=stop;stop=msg=>{if(aborter&&!aborter.signal.aborted){aborter.abort();if(curLang())term('<span class="w">■ Đã dừng.</span>')}prevStop(msg)};
const runLabel=()=>{if(curLang()){$('run').textContent='▶ Chạy (Ctrl+Enter)';$('status').textContent=''}};
const prevSet=setCode;setCode=s=>{prevSet(s);runLabel()};
const prevLesson=lesson;lesson=()=>{prevLesson();if(mode!=='lang')return;
 for(const p of $('lesson').querySelectorAll('p.d'))if(p.textContent.includes('trình online'))p.textContent='Viết vào khung code, bấm “▶ Chạy” rồi so kết quả với đáp án.';
 $('langbar').querySelector('a')?.remove()};

window.DZ={BT,plan,openWin,FRAME,RUNNER,BOOT,TURTLE};
fileBar();side();lesson();
})();
