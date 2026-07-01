/*
* This Javascript program is a conversion of the .Net version of the zlib-1.1.3
*/

// Copyright (c) 2006, ComponentAce
// http://www.componentace.com
// All rights reserved.

// Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

// Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer. 
// Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution. 
// Neither the name of ComponentAce nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission. 
// THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

/*
Copyright (c) 2001 Lapo Luchini.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice,
this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright 
notice, this list of conditions and the following disclaimer in 
the documentation and/or other materials provided with the distribution.

3. The names of the authors may not be used to endorse or promote products
derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED ``AS IS'' AND ANY EXPRESSED OR IMPLIED WARRANTIES,
INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE AUTHORS
OR ANY CONTRIBUTORS TO THIS SOFTWARE BE LIABLE FOR ANY DIRECT, INDIRECT,
INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA,
OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE,
EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/

class zlibConst {
    static version() {
        return this.version_Renamed_Field;
    }
}
zlibConst.version_Renamed_Field = "1.0.2";
zlibConst.Z_NO_COMPRESSION = 0;
zlibConst.Z_BEST_SPEED = 1;
zlibConst.Z_BEST_COMPRESSION = 9;
zlibConst.Z_DEFAULT_COMPRESSION = (-1);
zlibConst.Z_FILTERED = 1;
zlibConst.Z_HUFFMAN_ONLY = 2;
zlibConst.Z_DEFAULT_STRATEGY = 0;
zlibConst.Z_NO_FLUSH = 0;
zlibConst.Z_PARTIAL_FLUSH = 1;
zlibConst.Z_SYNC_FLUSH = 2;
zlibConst.Z_FULL_FLUSH = 3;
zlibConst.Z_FINISH = 4;
zlibConst.Z_OK = 0;
zlibConst.Z_STREAM_END = 1;
zlibConst.Z_NEED_DICT = 2;
zlibConst.Z_ERRNO = -1;
zlibConst.Z_STREAM_ERROR = -2;
zlibConst.Z_DATA_ERROR = -3;
zlibConst.Z_MEM_ERROR = -4;
zlibConst.Z_BUF_ERROR = -5;
zlibConst.Z_VERSION_ERROR = -6;
class Adler32 {
    constructor() {
        this.BASE = 65521;
        this.NMAX = 5552;
    }
    adler32(adler, buf, index, len) {
        if (buf == null) {
            return 1;
        }
        let s1 = (adler & 0xffff);
        let s2 = ((adler >> 16) & 0xffff) ;
        let k;
        while (len > 0) {
            k = len < this.NMAX ? len : this.NMAX;
            len -= k;
            while (k >= 16) {
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                s1 += (buf[index++] & 0xff) ;
                s2 += s1;
                k -= 16;
            }
            if (k != 0) {
                do {
                    s1 += (buf[index++] & 0xff) ;
                    s2 += s1;
                } while (--k != 0);
            }
            s1 %= this.BASE;
            s2 %= this.BASE;
        }
        return ((s2 << 16) | s1) ;
    }
}
class InfTree {
    constructor() {
        this.Z_STREAM_END = 1;
        this.Z_NEED_DICT = 2;
        this.Z_ERRNO = -1;
        this.Z_STREAM_ERROR = -2;
        this.Z_VERSION_ERROR = -6;
    }
    static huft_build(b, bindex, n, s, d, e, t, m, hp, hn, v) {
        let a;
        let c = [];
        let f;
        let g;
        let h;
        let i;
        let j;
        let k;
        let l;
        let mask;
        let p;
        let q;
        let r = [];
        let u = [];
        let w;
        let x = [];
        let xp;
        let y;
        let z;
        p = 0;
        i = n;
        do {
            c[b[bindex + p]]++;
            p++;
            i--;
        } while (i != 0);
        if (c[0] == n) {
            t[0] = -1;
            m[0] = 0;
            return this.Z_OK;
        }
        l = m[0];
        for (j = 1; j <= this.BMAX; j++)
            if (c[j] != 0)
                break;
        k = j;
        if (l < j) {
            l = j;
        }
        for (i = this.BMAX; i != 0; i--) {
            if (c[i] != 0)
                break;
        }
        g = i;
        if (l > i) {
            l = i;
        }
        m[0] = l;
        for (y = (1 << j) ; j < i; j++, y = (y << 1) ) {
            if ((y -= c[j]) < 0) {
                return this.Z_DATA_ERROR;
            }
        }
        if ((y -= c[i]) < 0) {
            return this.Z_DATA_ERROR;
        }
        c[i] += y;
        x[1] = j = 0;
        p = 1;
        xp = 2;
        while (--i != 0) {
            x[xp] = (j += c[p]);
            xp++;
            p++;
        }
        i = 0;
        p = 0;
        do {
            if ((j = b[bindex + p]) != 0) {
                v[x[j]++] = i;
            }
            p++;
        } while (++i < n);
        n = x[g];
        x[0] = i = 0;
        p = 0;
        h = -1;
        w = -l;
        u[0] = 0;
        q = 0;
        z = 0;
        for (; k <= g; k++) {
            a = c[k];
            while (a-- != 0) {
                while (k > w + l) {
                    h++;
                    w += l;
                    z = g - w;
                    z = (z > l) ? l : z;
                    if ((f = (1 << (j = k - w)) ) > a + 1) {
                        f -= (a + 1);
                        xp = k;
                        if (j < z) {
                            while (++j < z) {
                                if (((f <<= 1) ) <= c[++xp])
                                    break;
                                f -= c[xp];
                            }
                        }
                    }
                    z = (1 << j) ;
                    if (hn[0] + z > this.MANY)
                        return this.Z_DATA_ERROR;
                    u[h] = q = hn[0];
                    hn[0] += z;
                    if (h != 0) {
                        x[h] = i;
                        r[0] = j & 255;
                        r[1] = l & 255;
                        j = SupportClass.URShift(i, (w - l));
                        r[2] = (q - u[h - 1] - j) & 0xFFFFFFFF;
                        hp = ExtendedArray.Copy(r, 0, hp, (u[h - 1] + j) * 3, 3);
                    }
                    else {
                        t[0] = q;
                    }
                }
                r[1] = (k - w) & 255;
                if (p >= n) {
                    r[0] = 128 + 64;
                }
                else if (v[p] < s) {
                    r[0] = (v[p] < 256 ? 0 : 32 + 64) & 255;
                    r[2] = v[p++];
                }
                else {
                    r[0] = (e[v[p] - s] + 16 + 64) & 255;
                    r[2] = d[v[p++] - s];
                }
                f = (1 << (k - w)) ;
                for (j = SupportClass.URShift(i, w); j < z; j += f) {
                    hp = ExtendedArray.Copy(r, 0, hp, (q + j) * 3, 3);
                }
                for (j = (1 << (k - 1)) ; ((i & j) ) != 0; j = SupportClass.URShift(j, 1)) {
                    i = (i ^ j) ;
                }
                i = (i ^ j) ;
                mask = ((1 << w) ) - 1;
                while (((i & mask) ) != x[h]) {
                    h--;
                    w -= l;
                    mask = ((1 << w) ) - 1;
                }
            }
        }
        return y != 0 && g != 1 ? this.Z_BUF_ERROR : this.Z_OK;
    }
    static inflate_trees_bits(c, bb, tb, hp, z) {
        let r;
        let hn = [];
        let v = [];
        r = this.huft_build(c, 0, 19, 19, null, null, tb, bb, hp, hn, v);
        if (r == this.Z_DATA_ERROR) {
            z.msg = "oversubscribed dynamic bit lengths tree";
        }
        else if (r == this.Z_BUF_ERROR || bb[0] == 0) {
            z.msg = "incomplete dynamic bit lengths tree";
            r = this.Z_DATA_ERROR;
        }
        return r;
    }
    static inflate_trees_dynamic(nl, nd, c, bl, bd, tl, td, hp, z) {
        let r;
        let hn = [];
        let v = [];
        r = this.huft_build(c, 0, nl, 257, this.cplens, this.cplext, tl, bl, hp, hn, v);
        if (r != this.Z_OK || bl[0] == 0) {
            if (r == this.Z_DATA_ERROR) {
                z.msg = "oversubscribed literal/length tree";
            }
            else if (r != this.Z_MEM_ERROR) {
                z.msg = "incomplete literal/length tree";
                r = this.Z_DATA_ERROR;
            }
            return r;
        }
        r = this.huft_build(c, nl, nd, 0, this.cpdist, this.cpdext, td, bd, hp, hn, v);
        if (r != this.Z_OK || (bd[0] == 0 && nl > 257)) {
            if (r == this.Z_DATA_ERROR) {
                z.msg = "oversubscribed distance tree";
            }
            else if (r == this.Z_BUF_ERROR) {
                z.msg = "incomplete distance tree";
                r = this.Z_DATA_ERROR;
            }
            else if (r != this.Z_MEM_ERROR) {
                z.msg = "empty distance tree with lengths";
                r = this.Z_DATA_ERROR;
            }
            return r;
        }
        return this.Z_OK;
    }
    static inflate_trees_fixed(bl, bd, tl, td, z) {
        bl[0] = this.fixed_bl;
        bd[0] = this.fixed_bd;
        tl[0] = this.fixed_tl;
        td[0] = this.fixed_td;
        return this.Z_OK;
    }
}
InfTree.MANY = 1440;
InfTree.Z_OK = 0;
InfTree.Z_DATA_ERROR = -3;
InfTree.Z_MEM_ERROR = -4;
InfTree.Z_BUF_ERROR = -5;
InfTree.fixed_bl = 9;
InfTree.fixed_bd = 5;
InfTree.fixed_tl = [96, 7, 256, 0, 8, 80, 0, 8, 16, 84, 8, 115, 82, 7, 31, 0, 8, 112, 0, 8, 48, 0, 9, 192, 80, 7, 10, 0, 8, 96, 0, 8, 32, 0, 9, 160, 0, 8, 0, 0, 8, 128, 0, 8, 64, 0, 9, 224, 80, 7, 6, 0, 8, 88, 0, 8, 24, 0, 9, 144, 83, 7, 59, 0, 8, 120, 0, 8, 56, 0, 9, 208, 81, 7, 17, 0, 8, 104, 0, 8, 40, 0, 9, 176, 0, 8, 8, 0, 8, 136, 0, 8, 72, 0, 9, 240, 80, 7, 4, 0, 8, 84, 0, 8, 20, 85, 8, 227, 83, 7, 43, 0, 8, 116, 0, 8, 52, 0, 9, 200, 81, 7, 13, 0, 8, 100, 0, 8, 36, 0, 9, 168, 0, 8, 4, 0, 8, 132, 0, 8, 68, 0, 9, 232, 80, 7, 8, 0, 8, 92, 0, 8, 28, 0, 9, 152, 84, 7, 83, 0, 8, 124, 0, 8, 60, 0, 9, 216, 82, 7, 23, 0, 8, 108, 0, 8, 44, 0, 9, 184, 0, 8, 12, 0, 8, 140, 0, 8, 76, 0, 9, 248, 80, 7, 3, 0, 8, 82, 0, 8, 18, 85, 8, 163, 83, 7, 35, 0, 8, 114, 0, 8, 50, 0, 9, 196, 81, 7, 11, 0, 8, 98, 0, 8, 34, 0, 9, 164, 0, 8, 2, 0, 8, 130, 0, 8, 66, 0, 9, 228, 80, 7, 7, 0, 8, 90, 0, 8, 26, 0, 9, 148, 84, 7, 67, 0, 8, 122, 0, 8, 58, 0, 9, 212, 82, 7, 19, 0, 8, 106, 0, 8, 42, 0, 9, 180, 0, 8, 10, 0, 8, 138, 0, 8, 74, 0, 9, 244, 80, 7, 5, 0, 8, 86, 0, 8, 22, 192, 8, 0, 83, 7, 51, 0, 8, 118, 0, 8, 54, 0, 9, 204, 81, 7, 15, 0, 8, 102, 0, 8, 38, 0, 9, 172, 0, 8, 6, 0, 8, 134, 0, 8, 70, 0, 9, 236, 80, 7, 9, 0, 8, 94, 0, 8, 30, 0, 9, 156, 84, 7, 99, 0, 8, 126, 0, 8, 62, 0, 9, 220, 82, 7, 27, 0, 8, 110, 0, 8, 46, 0, 9, 188, 0, 8, 14, 0, 8, 142, 0, 8, 78, 0, 9, 252, 96, 7, 256, 0, 8, 81, 0, 8, 17, 85, 8, 131, 82, 7, 31, 0, 8, 113, 0, 8, 49, 0, 9, 194, 80, 7, 10, 0, 8, 97, 0, 8, 33, 0, 9, 162, 0, 8, 1, 0, 8, 129, 0, 8, 65, 0, 9, 226, 80, 7, 6, 0, 8, 89, 0, 8, 25, 0, 9, 146, 83, 7, 59, 0, 8, 121, 0, 8, 57, 0, 9, 210, 81, 7, 17, 0, 8, 105, 0, 8, 41, 0, 9, 178, 0, 8, 9, 0, 8, 137, 0, 8, 73, 0, 9, 242, 80, 7, 4, 0, 8, 85, 0, 8, 21, 80, 8, 258, 83, 7, 43, 0, 8, 117, 0, 8, 53, 0, 9, 202, 81, 7, 13, 0, 8, 101, 0, 8, 37, 0, 9, 170, 0, 8, 5, 0, 8, 133, 0, 8, 69, 0, 9, 234, 80, 7, 8, 0, 8, 93, 0, 8, 29, 0, 9, 154, 84, 7, 83, 0, 8, 125, 0, 8, 61, 0, 9, 218, 82, 7, 23, 0, 8, 109, 0, 8, 45, 0, 9, 186,
    0, 8, 13, 0, 8, 141, 0, 8, 77, 0, 9, 250, 80, 7, 3, 0, 8, 83, 0, 8, 19, 85, 8, 195, 83, 7, 35, 0, 8, 115, 0, 8, 51, 0, 9, 198, 81, 7, 11, 0, 8, 99, 0, 8, 35, 0, 9, 166, 0, 8, 3, 0, 8, 131, 0, 8, 67, 0, 9, 230, 80, 7, 7, 0, 8, 91, 0, 8, 27, 0, 9, 150, 84, 7, 67, 0, 8, 123, 0, 8, 59, 0, 9, 214, 82, 7, 19, 0, 8, 107, 0, 8, 43, 0, 9, 182, 0, 8, 11, 0, 8, 139, 0, 8, 75, 0, 9, 246, 80, 7, 5, 0, 8, 87, 0, 8, 23, 192, 8, 0, 83, 7, 51, 0, 8, 119, 0, 8, 55, 0, 9, 206, 81, 7, 15, 0, 8, 103, 0, 8, 39, 0, 9, 174, 0, 8, 7, 0, 8, 135, 0, 8, 71, 0, 9, 238, 80, 7, 9, 0, 8, 95, 0, 8, 31, 0, 9, 158, 84, 7, 99, 0, 8, 127, 0, 8, 63, 0, 9, 222, 82, 7, 27, 0, 8, 111, 0, 8, 47, 0, 9, 190, 0, 8, 15, 0, 8, 143, 0, 8, 79, 0, 9, 254, 96, 7, 256, 0, 8, 80, 0, 8, 16, 84, 8, 115, 82, 7, 31, 0, 8, 112, 0, 8, 48, 0, 9, 193, 80, 7, 10, 0, 8, 96, 0, 8, 32, 0, 9, 161, 0, 8, 0, 0, 8, 128, 0, 8, 64, 0, 9, 225, 80, 7, 6, 0, 8, 88, 0, 8, 24, 0, 9, 145, 83, 7, 59, 0, 8, 120, 0, 8, 56, 0, 9, 209, 81, 7, 17, 0, 8, 104, 0, 8, 40, 0, 9, 177, 0, 8, 8, 0, 8, 136, 0, 8, 72, 0, 9, 241, 80, 7, 4, 0, 8, 84, 0, 8, 20, 85, 8, 227, 83, 7, 43, 0, 8, 116, 0, 8, 52, 0, 9, 201, 81, 7, 13, 0, 8, 100, 0, 8, 36, 0, 9, 169, 0, 8, 4, 0, 8, 132, 0, 8, 68, 0, 9, 233, 80, 7, 8, 0, 8, 92, 0, 8, 28, 0, 9, 153, 84, 7, 83, 0, 8, 124, 0, 8, 60, 0, 9, 217, 82, 7, 23, 0, 8, 108, 0, 8, 44, 0, 9, 185, 0, 8, 12, 0, 8, 140, 0, 8, 76, 0, 9, 249, 80, 7, 3, 0, 8, 82, 0, 8, 18, 85, 8, 163, 83, 7, 35, 0, 8, 114, 0, 8, 50, 0, 9, 197, 81, 7, 11, 0, 8, 98, 0, 8, 34, 0, 9, 165, 0, 8, 2, 0, 8, 130, 0, 8, 66, 0, 9, 229, 80, 7, 7, 0, 8, 90, 0, 8, 26, 0, 9, 149, 84, 7, 67, 0, 8, 122, 0, 8, 58, 0, 9, 213, 82, 7, 19, 0, 8, 106, 0, 8, 42, 0, 9, 181, 0, 8, 10, 0, 8, 138, 0, 8, 74, 0, 9, 245, 80, 7, 5, 0, 8, 86, 0, 8, 22, 192, 8, 0, 83, 7, 51, 0, 8, 118, 0, 8, 54, 0, 9, 205, 81, 7, 15, 0, 8, 102, 0, 8, 38, 0, 9, 173, 0, 8, 6, 0, 8, 134, 0, 8, 70, 0, 9, 237, 80, 7, 9, 0, 8, 94, 0, 8, 30, 0, 9, 157, 84, 7, 99, 0, 8, 126, 0, 8, 62, 0, 9, 221, 82, 7, 27, 0, 8, 110, 0, 8, 46, 0, 9, 189, 0, 8,
    14, 0, 8, 142, 0, 8, 78, 0, 9, 253, 96, 7, 256, 0, 8, 81, 0, 8, 17, 85, 8, 131, 82, 7, 31, 0, 8, 113, 0, 8, 49, 0, 9, 195, 80, 7, 10, 0, 8, 97, 0, 8, 33, 0, 9, 163, 0, 8, 1, 0, 8, 129, 0, 8, 65, 0, 9, 227, 80, 7, 6, 0, 8, 89, 0, 8, 25, 0, 9, 147, 83, 7, 59, 0, 8, 121, 0, 8, 57, 0, 9, 211, 81, 7, 17, 0, 8, 105, 0, 8, 41, 0, 9, 179, 0, 8, 9, 0, 8, 137, 0, 8, 73, 0, 9, 243, 80, 7, 4, 0, 8, 85, 0, 8, 21, 80, 8, 258, 83, 7, 43, 0, 8, 117, 0, 8, 53, 0, 9, 203, 81, 7, 13, 0, 8, 101, 0, 8, 37, 0, 9, 171, 0, 8, 5, 0, 8, 133, 0, 8, 69, 0, 9, 235, 80, 7, 8, 0, 8, 93, 0, 8, 29, 0, 9, 155, 84, 7, 83, 0, 8, 125, 0, 8, 61, 0, 9, 219, 82, 7, 23, 0, 8, 109, 0, 8, 45, 0, 9, 187, 0, 8, 13, 0, 8, 141, 0, 8, 77, 0, 9, 251, 80, 7, 3, 0, 8, 83, 0, 8, 19, 85, 8, 195, 83, 7, 35, 0, 8, 115, 0, 8, 51, 0, 9, 199, 81, 7, 11, 0, 8, 99, 0, 8, 35, 0, 9, 167, 0, 8, 3, 0, 8, 131, 0, 8, 67, 0, 9, 231, 80, 7, 7, 0, 8, 91, 0, 8, 27, 0, 9, 151, 84, 7, 67, 0, 8, 123, 0, 8, 59, 0, 9, 215, 82, 7, 19, 0, 8, 107, 0, 8, 43, 0, 9, 183, 0, 8, 11, 0, 8, 139, 0, 8, 75, 0, 9, 247, 80, 7, 5, 0, 8, 87, 0, 8, 23, 192, 8, 0, 83, 7, 51, 0, 8, 119, 0, 8, 55, 0, 9, 207, 81, 7, 15, 0, 8, 103, 0, 8, 39, 0, 9, 175, 0, 8, 7, 0, 8, 135, 0, 8, 71, 0, 9, 239, 80, 7, 9, 0, 8, 95, 0, 8, 31, 0, 9, 159, 84, 7, 99, 0, 8, 127, 0, 8, 63, 0, 9, 223, 82, 7, 27, 0, 8, 111, 0, 8, 47, 0, 9, 191, 0, 8, 15, 0, 8, 143, 0, 8, 79, 0, 9, 255];
InfTree.fixed_td = [80, 5, 1, 87, 5, 257, 83, 5, 17, 91, 5, 4097, 81, 5, 5, 89, 5, 1025, 85, 5, 65, 93, 5, 16385, 80, 5, 3, 88, 5, 513, 84, 5, 33, 92, 5, 8193, 82, 5, 9, 90, 5, 2049, 86, 5, 129, 192, 5, 24577, 80, 5, 2, 87, 5, 385, 83, 5, 25, 91, 5, 6145, 81, 5, 7, 89, 5, 1537, 85, 5, 97, 93, 5, 24577, 80, 5, 4, 88, 5, 769, 84, 5, 49, 92, 5, 12289, 82, 5, 13, 90, 5, 3073, 86, 5, 193, 192, 5, 24577];
InfTree.cplens = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0];
InfTree.cplext = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 112, 112];
InfTree.cpdist = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
InfTree.cpdext = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
InfTree.BMAX = 15;
class InfBlocks {
    constructor(z, checkfn, w) {
        this.MANY = 1440;
        this.Z_OK = 0;
        this.Z_STREAM_END = 1;
        this.Z_NEED_DICT = 2;
        this.Z_ERRNO = -1;
        this.Z_STREAM_ERROR = -2;
        this.Z_DATA_ERROR = -3;
        this.Z_MEM_ERROR = -4;
        this.Z_BUF_ERROR = -5;
        this.Z_VERSION_ERROR = -6;
        this.TYPE = 0;
        this.LENS = 1;
        this.STORED = 2;
        this.TABLE = 3;
        this.BTREE = 4;
        this.DTREE = 5;
        this.CODES = 6;
        this.DRY = 7;
        this.DONE = 8;
        this.BAD = 9;
        this.bb = [];
        this.tb = [];
        this.hufts = [];
        this.window = [];
        this.end = w;
        this.checkfn = checkfn;
        this.mode = this.TYPE;
        this.reset(z, null);
    }
    reset(z, c) {
        if (c != null)
            c[0] = this.check;
        if (this.mode == this.BTREE || this.mode == this.DTREE) {
            this.blens = null;
        }
        if (this.mode == this.CODES) {
            this.codes.free(z);
        }
        this.mode = this.TYPE;
        this.bitk = 0;
        this.bitb = 0;
        this.read = this.write = 0;
        if (this.checkfn != null)
            z.adler = this.check = z._adler.adler32(0, null, 0, 0);
    }
    proc(z, r) {
        let t;
        let b;
        let k;
        let p;
        let n;
        let q;
        let m;
        {
            p = z.next_in_index;
            n = z.avail_in;
            b = this.bitb;
            k = this.bitk;
        }
        {
            q = this.write;
            m = (q < this.read ? this.read - q - 1 : this.end - q) & 0xFFFFFFFF;
        }
        while (true) {
            switch (this.mode) {
                case this.TYPE:
                    while (k < (3)) {
                        if (n != 0) {
                            r = this.Z_OK;
                        }
                        else {
                            this.bitb = b;
                            this.bitk = k;
                            z.avail_in = n;
                            z.total_in += p - z.next_in_index;
                            z.next_in_index = p;
                            this.write = q;
                            return this.inflate_flush(z, r);
                        }
                        ;
                        n--;
                        b = (b | (z.next_in[p++] & 0xff) << k) ;
                        k += 8;
                    }
                    t = (b & 7) & 0xFFFFFFFF ;
                    this.last = (t & 1) ;
                    switch (SupportClass.URShift(t, 1)) {
                        case 0:
                            {
                                b = SupportClass.URShift(b, (3));
                                k -= (3);
                            }
                            t = (k & 7) ;
                            {
                                b = SupportClass.URShift(b, (t));
                                k -= (t);
                            }
                            this.mode = this.LENS;
                            break;
                        case 1:
                            {
                                let bl = [];
                                let bd = [];
                                let tl = [];
                                let td = [];
                                InfTree.inflate_trees_fixed(bl, bd, tl, td, z);
                                this.codes = new InfCodes(bl[0], bd[0], tl[0], 0, td[0], 0, z);
                            }
                            {
                                b = SupportClass.URShift(b, (3));
                                k -= (3);
                            }
                            this.mode = this.CODES;
                            break;
                        case 2:
                            {
                                b = SupportClass.URShift(b, (3));
                                k -= (3);
                            }
                            this.mode = this.TABLE;
                            break;
                        case 3:
                            {
                                b = SupportClass.URShift(b, (3));
                                k -= (3);
                            }
                            this.mode = this.BAD;
                            z.msg = "invalid block type";
                            r = this.Z_DATA_ERROR;
                            this.bitb = b;
                            this.bitk = k;
                            z.avail_in = n;
                            z.total_in += p - z.next_in_index;
                            z.next_in_index = p;
                            this.write = q;
                            return this.inflate_flush(z, r);
                    }
                    break;
                case this.LENS:
                    while (k < (32)) {
                        if (n != 0) {
                            r = this.Z_OK;
                        }
                        else {
                            this.bitb = b;
                            this.bitk = k;
                            z.avail_in = n;
                            z.total_in += p - z.next_in_index;
                            z.next_in_index = p;
                            this.write = q;
                            return this.inflate_flush(z, r);
                        }
                        ;
                        n--;
                        b = (b | (z.next_in[p++] & 0xff) << k) ;
                        k += 8;
                    }
                    if ((((SupportClass.URShift(((~b) ), 16)) & 0xffff) ) != ((b & 0xffff) )) {
                        this.mode = this.BAD;
                        z.msg = "invalid stored block lengths";
                        r = this.Z_DATA_ERROR;
                        this.bitb = b;
                        this.bitk = k;
                        z.avail_in = n;
                        z.total_in += p - z.next_in_index;
                        z.next_in_index = p;
                        this.write = q;
                        return this.inflate_flush(z, r);
                    }
                    this.left = (b & 0xffff) ;
                    b = k = 0;
                    this.mode = this.left != 0 ? this.STORED : (this.last != 0 ? this.DRY : this.TYPE);
                    break;
                case this.STORED:
                    if (n == 0) {
                        this.bitb = b;
                        this.bitk = k;
                        z.avail_in = n;
                        z.total_in += p - z.next_in_index;
                        z.next_in_index = p;
                        this.write = q;
                        return this.inflate_flush(z, r);
                    }
                    if (m == 0) {
                        if (q == this.end && this.read != 0) {
                            q = 0;
                            m = (q < this.read ? this.read - q - 1 : this.end - q) & 0xFFFFFFFF;
                        }
                        if (m == 0) {
                            this.write = q;
                            r = this.inflate_flush(z, r);
                            q = this.write;
                            m = (q < this.read ? this.read - q - 1 : this.end - q) & 0xFFFFFFFF;
                            if (q == this.end && this.read != 0) {
                                q = 0;
                                m = (q < this.read ? this.read - q - 1 : this.end - q) & 0xFFFFFFFF;
                            }
                            if (m == 0) {
                                this.bitb = b;
                                this.bitk = k;
                                z.avail_in = n;
                                z.total_in += p - z.next_in_index;
                                z.next_in_index = p;
                                this.write = q;
                                return this.inflate_flush(z, r);
                            }
                        }
                    }
                    r = this.Z_OK;
                    t = this.left;
                    if (t > n)
                        t = n;
                    if (t > m)
                        t = m;
                    this.window = ExtendedArray.Copy(z.next_in, p, this.window, q, t);
                    p += t;
                    n -= t;
                    q += t;
                    m -= t;
                    if ((this.left -= t) != 0)
                        break;
                    this.mode = this.last != 0 ? this.DRY : this.TYPE;
                    break;
                case this.TABLE:
                    while (k < (14)) {
                        if (n != 0) {
                            r = this.Z_OK;
                        }
                        else {
                            this.bitb = b;
                            this.bitk = k;
                            z.avail_in = n;
                            z.total_in += p - z.next_in_index;
                            z.next_in_index = p;
                            this.write = q;
                            return this.inflate_flush(z, r);
                        }
                        ;
                        n--;
                        b = (b | (z.next_in[p++] & 0xff) << k) ;
                        k += 8;
                    }
                    this.table = t = (b & 0x3fff) ;
                    if (((t & 0x1f) ) > 29 || (((t >> 5) & 0x1f) ) > 29) {
                        this.mode = this.BAD;
                        z.msg = "too many length or distance symbols";
                        r = this.Z_DATA_ERROR;
                        this.bitb = b;
                        this.bitk = k;
                        z.avail_in = n;
                        z.total_in += p - z.next_in_index;
                        z.next_in_index = p;
                        this.write = q;
                        return this.inflate_flush(z, r);
                    }
                    t = 258 + ((t & 0x1f) ) + (((t >> 5) & 0x1f) );
                    this.blens = [];
                    {
                        b = SupportClass.URShift(b, (14));
                        k -= (14);
                    }
                    this.index = 0;
                    this.mode = this.BTREE;
                case this.BTREE:
                    while (this.index < 4 + (SupportClass.URShift(this.table, 10))) {
                        while (k < (3)) {
                            if (n != 0) {
                                r = this.Z_OK;
                            }
                            else {
                                this.bitb = b;
                                this.bitk = k;
                                z.avail_in = n;
                                z.total_in += p - z.next_in_index;
                                z.next_in_index = p;
                                this.write = q;
                                return this.inflate_flush(z, r);
                            }
                            ;
                            n--;
                            b = (b | (z.next_in[p++] & 0xff) << k) ;
                            k += 8;
                        }
                        this.blens[InfBlocks.border[this.index++]] = (b & 7) ;
                        {
                            b = SupportClass.URShift(b, (3));
                            k -= (3);
                        }
                    }
                    while (this.index < 19) {
                        this.blens[InfBlocks.border[this.index++]] = 0;
                    }
                    this.bb[0] = 7;
                    t = InfTree.inflate_trees_bits(this.blens, this.bb, this.tb, this.hufts, z);
                    if (t != this.Z_OK) {
                        r = t;
                        if (r == this.Z_DATA_ERROR) {
                            this.blens = null;
                            this.mode = this.BAD;
                        }
                        this.bitb = b;
                        this.bitk = k;
                        z.avail_in = n;
                        z.total_in += p - z.next_in_index;
                        z.next_in_index = p;
                        this.write = q;
                        return this.inflate_flush(z, r);
                    }
                    this.index = 0;
                    this.mode = this.DTREE;
                case this.DTREE:
                    while (true) {
                        t = this.table;
                        if (!(this.index < 258 + ((t & 0x1f) ) + (((t >> 5) & 0x1f) ))) {
                            break;
                        }
                        let i, j, c;
                        t = this.bb[0];
                        while (k < (t)) {
                            if (n != 0) {
                                r = this.Z_OK;
                            }
                            else {
                                this.bitb = b;
                                this.bitk = k;
                                z.avail_in = n;
                                z.total_in += p - z.next_in_index;
                                z.next_in_index = p;
                                this.write = q;
                                return this.inflate_flush(z, r);
                            }
                            ;
                            n--;
                            b = (b | (z.next_in[p++] & 0xff) << k) ;
                            k += 8;
                        }
                        if (this.tb[0] == -1) {
                        }
                        t = this.hufts[(this.tb[0] + ((b & InfBlocks.inflate_mask[t]) )) * 3 + 1];
                        c = this.hufts[(this.tb[0] + ((b & InfBlocks.inflate_mask[t]) )) * 3 + 2];
                        if (c < 16) {
                            b = SupportClass.URShift(b, (t));
                            k -= (t);
                            this.blens[this.index++] = c;
                        }
                        else {
                            i = c == 18 ? 7 : c - 14;
                            j = c == 18 ? 11 : 3;
                            while (k < (t + i)) {
                                if (n != 0) {
                                    r = this.Z_OK;
                                }
                                else {
                                    this.bitb = b;
                                    this.bitk = k;
                                    z.avail_in = n;
                                    z.total_in += p - z.next_in_index;
                                    z.next_in_index = p;
                                    this.write = q;
                                    return this.inflate_flush(z, r);
                                }
                                ;
                                n--;
                                b = (b | (z.next_in[p++] & 0xff) << k) ;
                                k += 8;
                            }
                            b = SupportClass.URShift(b, (t));
                            k -= (t);
                            j += ((b & InfBlocks.inflate_mask[i]) );
                            b = SupportClass.URShift(b, (i));
                            k -= (i);
                            i = this.index;
                            t = this.table;
                            if (i + j > 258 + ((t & 0x1f) ) + (((t >> 5) & 0x1f) ) || (c == 16 && i < 1)) {
                                this.blens = null;
                                this.mode = this.BAD;
                                z.msg = "invalid bit length repeat";
                                r = this.Z_DATA_ERROR;
                                this.bitb = b;
                                this.bitk = k;
                                z.avail_in = n;
                                z.total_in += p - z.next_in_index;
                                z.next_in_index = p;
                                this.write = q;
                                return this.inflate_flush(z, r);
                            }
                            c = c == 16 ? this.blens[i - 1] : 0;
                            do {
                                this.blens[i++] = c;
                            } while (--j != 0);
                            this.index = i;
                        }
                    }
                    this.tb[0] = -1;
                    {
                        let bl = [];
                        let bd = [];
                        let tl = [];
                        let td = [];
                        bl[0] = 9;
                        bd[0] = 6;
                        t = this.table;
                        t = InfTree.inflate_trees_dynamic(257 + ((t & 0x1f) ), 1 + (((t >> 5) & 0x1f) ), this.blens, bl, bd, tl, td, this.hufts, z);
                        if (t != this.Z_OK) {
                            if (t == this.Z_DATA_ERROR) {
                                this.blens = null;
                                this.mode = this.BAD;
                            }
                            r = t;
                            this.bitb = b;
                            this.bitk = k;
                            z.avail_in = n;
                            z.total_in += p - z.next_in_index;
                            z.next_in_index = p;
                            this.write = q;
                            return this.inflate_flush(z, r);
                        }
                        this.codes = new InfCodes(bl[0], bd[0], this.hufts, tl[0], this.hufts, td[0], z);
                    }
                    this.blens = null;
                    this.mode = this.CODES;
                case this.CODES:
                    this.bitb = b;
                    this.bitk = k;
                    z.avail_in = n;
                    z.total_in += p - z.next_in_index;
                    z.next_in_index = p;
                    this.write = q;
                    if ((r = this.codes.proc(this, z, r)) != this.Z_STREAM_END) {
                        return this.inflate_flush(z, r);
                    }
                    r = this.Z_OK;
                    this.codes.free(z);
                    p = z.next_in_index;
                    n = z.avail_in;
                    b = this.bitb;
                    k = this.bitk;
                    q = this.write;
                    m = (q < this.read ? this.read - q - 1 : this.end - q) & 0xFFFFFFFF;
                    if (this.last == 0) {
                        this.mode = this.TYPE;
                        break;
                    }
                    this.mode = this.DRY;
                case this.DRY:
                    this.write = q;
                    r = this.inflate_flush(z, r);
                    q = this.write;
                    m = (q < this.read ? this.read - q - 1 : this.end - q) & 0xFFFFFFFF;
                    if (this.read != this.write) {
                        this.bitb = b;
                        this.bitk = k;
                        z.avail_in = n;
                        z.total_in += p - z.next_in_index;
                        z.next_in_index = p;
                        this.write = q;
                        return this.inflate_flush(z, r);
                    }
                    this.mode = this.DONE;
                case this.DONE:
                    r = this.Z_STREAM_END;
                    this.bitb = b;
                    this.bitk = k;
                    z.avail_in = n;
                    z.total_in += p - z.next_in_index;
                    z.next_in_index = p;
                    this.write = q;
                    return this.inflate_flush(z, r);
                case this.BAD:
                    r = this.Z_DATA_ERROR;
                    this.bitb = b;
                    this.bitk = k;
                    z.avail_in = n;
                    z.total_in += p - z.next_in_index;
                    z.next_in_index = p;
                    this.write = q;
                    return this.inflate_flush(z, r);
                default:
                    r = this.Z_STREAM_ERROR;
                    this.bitb = b;
                    this.bitk = k;
                    z.avail_in = n;
                    z.total_in += p - z.next_in_index;
                    z.next_in_index = p;
                    this.write = q;
                    return this.inflate_flush(z, r);
            }
        }
    }
    free(z) {
        this.reset(z, null);
        this.window = null;
        this.hufts = null;
    }
    set_dictionary(d, start, n) {
        this.window = ExtendedArray.Copy(d, start, this.window, 0, n);
        this.read = this.write = n;
    }
    sync_point() {
        return this.mode == this.LENS ? 1 : 0;
    }
    inflate_flush(z, r) {
        let n;
        let p;
        let q;
        p = z.next_out_index;
        q = this.read;
        n = ((q <= this.write ? this.write : this.end) - q) & 0xFFFFFFFF;
        if (n > z.avail_out)
            n = z.avail_out;
        if (n != 0 && r == this.Z_BUF_ERROR)
            r = this.Z_OK;
        z.avail_out -= n;
        z.total_out += n;
        if (this.checkfn != null)
            z.adler = this.check = z._adler.adler32(this.check, this.window, q, n);
        z.next_out = ExtendedArray.Copy(this.window, q, z.next_out, p, n);
        p += n;
        q += n;
        if (q == this.end) {
            q = 0;
            if (this.write == this.end)
                this.write = 0;
            n = this.write - q;
            if (n > z.avail_out)
                n = z.avail_out;
            if (n != 0 && r == this.Z_BUF_ERROR)
                r = this.Z_OK;
            z.avail_out -= n;
            z.total_out += n;
            if (this.checkfn != null)
                z.adler = this.check = z._adler.adler32(this.check, this.window, q, n);
            z.next_out = ExtendedArray.Copy(this.window, q, z.next_out, p, n);
            p += n;
            q += n;
        }
        z.next_out_index = p;
        this.read = q;
        return r;
    }
}
InfBlocks.inflate_mask = [0x00000000, 0x00000001, 0x00000003, 0x00000007, 0x0000000f, 0x0000001f, 0x0000003f, 0x0000007f, 0x000000ff, 0x000001ff, 0x000003ff, 0x000007ff, 0x00000fff, 0x00001fff, 0x00003fff, 0x00007fff, 0x0000ffff];
InfBlocks.border = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
class InfCodes {
    constructor(bl, bd, tl, tl_index, td, td_index, z) {
        this.Z_OK = 0;
        this.Z_STREAM_END = 1;
        this.Z_NEED_DICT = 2;
        this.Z_ERRNO = -1;
        this.Z_STREAM_ERROR = -2;
        this.Z_DATA_ERROR = -3;
        this.Z_MEM_ERROR = -4;
        this.Z_BUF_ERROR = -5;
        this.Z_VERSION_ERROR = -6;
        this.START = 0;
        this.LEN = 1;
        this.LENEXT = 2;
        this.DIST = 3;
        this.DISTEXT = 4;
        this.COPY = 5;
        this.LIT = 6;
        this.WASH = 7;
        this.END = 8;
        this.BADCODE = 9;
        this.tree_index = 0;
        this.mode = this.START;
        this.lbits = bl & 255;
        this.dbits = bd & 255;
        this.ltree = tl;
        this.ltree_index = tl_index;
        this.dtree = td;
        this.dtree_index = td_index;
    }
    proc(s, z, r) {
        let j;
        let tindex;
        let e;
        let b = 0;
        let k = 0;
        let p = 0;
        let n;
        let q;
        let m;
        let f;
        p = z.next_in_index;
        n = z.avail_in;
        b = s.bitb;
        k = s.bitk;
        q = s.write;
        m = q < s.read ? s.read - q - 1 : s.end - q;
        while (true) {
            switch (this.mode) {
                case this.START:
                    if (m >= 258 && n >= 10) {
                        s.bitb = b;
                        s.bitk = k;
                        z.avail_in = n;
                        z.total_in += p - z.next_in_index;
                        z.next_in_index = p;
                        s.write = q;
                        r = this.inflate_fast(this.lbits, this.dbits, this.ltree, this.ltree_index, this.dtree, this.dtree_index, s, z);
                        p = z.next_in_index;
                        n = z.avail_in;
                        b = s.bitb;
                        k = s.bitk;
                        q = s.write;
                        m = q < s.read ? s.read - q - 1 : s.end - q;
                        if (r != this.Z_OK) {
                            this.mode = r == this.Z_STREAM_END ? this.WASH : this.BADCODE;
                            break;
                        }
                    }
                    this.need = this.lbits;
                    this.tree = this.ltree;
                    this.tree_index = this.ltree_index;
                    this.mode = this.LEN;
                case this.LEN:
                    j = this.need;
                    while (k < (j)) {
                        if (n != 0)
                            r = this.Z_OK;
                        else {
                            s.bitb = b;
                            s.bitk = k;
                            z.avail_in = n;
                            z.total_in += p - z.next_in_index;
                            z.next_in_index = p;
                            s.write = q;
                            return s.inflate_flush(z, r);
                        }
                        n--;
                        b = (b | (z.next_in[p++] & 0xff) << k) ;
                        k += 8;
                    }
                    tindex = (this.tree_index + ((b & InfCodes.inflate_mask[j]) )) * 3;
                    b = SupportClass.URShift(b, (this.tree[tindex + 1]));
                    k -= (this.tree[tindex + 1]);
                    e = this.tree[tindex];
                    if (e == 0) {
                        this.lit = this.tree[tindex + 2];
                        this.mode = this.LIT;
                        break;
                    }
                    if (((e & 16) ) != 0) {
                        this.get_Renamed = (e & 15) ;
                        this.len = this.tree[tindex + 2];
                        this.mode = this.LENEXT;
                        break;
                    }
                    if ((e & 64) == 0) {
                        this.need = e;
                        this.tree_index = Math.floor(tindex / 3) + this.tree[tindex + 2];
                        break;
                    }
                    if (((e & 32) ) != 0) {
                        this.mode = this.WASH;
                        break;
                    }
                    this.mode = this.BADCODE;
                    z.msg = "invalid literal/length code";
                    r = this.Z_DATA_ERROR;
                    s.bitb = b;
                    s.bitk = k;
                    z.avail_in = n;
                    z.total_in += p - z.next_in_index;
                    z.next_in_index = p;
                    s.write = q;
                    return s.inflate_flush(z, r);
                case this.LENEXT:
                    j = this.get_Renamed;
                    while (k < (j)) {
                        if (n != 0)
                            r = this.Z_OK;
                        else {
                            s.bitb = b;
                            s.bitk = k;
                            z.avail_in = n;
                            z.total_in += p - z.next_in_index;
                            z.next_in_index = p;
                            s.write = q;
                            return s.inflate_flush(z, r);
                        }
                        n--;
                        b = (b | (z.next_in[p++] & 0xff) << k) ;
                        k += 8;
                    }
                    this.len += ((b & InfCodes.inflate_mask[j]) );
                    b = (b >> j) ;
                    k -= j;
                    this.need = this.dbits;
                    this.tree = this.dtree;
                    this.tree_index = this.dtree_index;
                    this.mode = this.DIST;
                case this.DIST:
                    j = this.need;
                    while (k < (j)) {
                        if (n != 0)
                            r = this.Z_OK;
                        else {
                            s.bitb = b;
                            s.bitk = k;
                            z.avail_in = n;
                            z.total_in += p - z.next_in_index;
                            z.next_in_index = p;
                            s.write = q;
                            return s.inflate_flush(z, r);
                        }
                        n--;
                        b = (b | (z.next_in[p++] & 0xff) << k) ;
                        k += 8;
                    }
                    tindex = (this.tree_index + ((b & InfCodes.inflate_mask[j]) )) * 3;
                    b = (b >> this.tree[tindex + 1]) ;
                    k -= this.tree[tindex + 1];
                    e = (this.tree[tindex]);
                    if (((e & 16) ) != 0) {
                        this.get_Renamed = (e & 15) ;
                        this.dist = this.tree[tindex + 2];
                        this.mode = this.DISTEXT;
                        break;
                    }
                    if (((e & 64) ) == 0) {
                        this.need = e;
                        this.tree_index = Math.floor(tindex / 3) + this.tree[tindex + 2];
                        break;
                    }
                    this.mode = this.BADCODE;
                    z.msg = "invalid distance code";
                    r = this.Z_DATA_ERROR;
                    s.bitb = b;
                    s.bitk = k;
                    z.avail_in = n;
                    z.total_in += p - z.next_in_index;
                    z.next_in_index = p;
                    s.write = q;
                    return s.inflate_flush(z, r);
                case this.DISTEXT:
                    j = this.get_Renamed;
                    while (k < (j)) {
                        if (n != 0)
                            r = this.Z_OK;
                        else {
                            s.bitb = b;
                            s.bitk = k;
                            z.avail_in = n;
                            z.total_in += p - z.next_in_index;
                            z.next_in_index = p;
                            s.write = q;
                            return s.inflate_flush(z, r);
                        }
                        n--;
                        b = (b | (z.next_in[p++] & 0xff) << k) ;
                        k += 8;
                    }
                    this.dist += ((b & InfCodes.inflate_mask[j]) );
                    b = (b >> j) ;
                    k -= j;
                    this.mode = this.COPY;
                case this.COPY:
                    f = q - this.dist;
                    while (f < 0) {
                        f += s.end;
                    }
                    while (this.len != 0) {
                        if (m == 0) {
                            if (q == s.end && s.read != 0) {
                                q = 0;
                                m = q < s.read ? s.read - q - 1 : s.end - q;
                            }
                            if (m == 0) {
                                s.write = q;
                                r = s.inflate_flush(z, r);
                                q = s.write;
                                m = q < s.read ? s.read - q - 1 : s.end - q;
                                if (q == s.end && s.read != 0) {
                                    q = 0;
                                    m = q < s.read ? s.read - q - 1 : s.end - q;
                                }
                                if (m == 0) {
                                    s.bitb = b;
                                    s.bitk = k;
                                    z.avail_in = n;
                                    z.total_in += p - z.next_in_index;
                                    z.next_in_index = p;
                                    s.write = q;
                                    return s.inflate_flush(z, r);
                                }
                            }
                        }
                        s.window[q++] = (s.window[f++]) & 255;
                        m--;
                        if (f == s.end)
                            f = 0;
                        this.len--;
                    }
                    this.mode = this.START;
                    break;
                case this.LIT:
                    if (m == 0) {
                        if (q == s.end && s.read != 0) {
                            q = 0;
                            m = q < s.read ? s.read - q - 1 : s.end - q;
                        }
                        if (m == 0) {
                            s.write = q;
                            r = s.inflate_flush(z, r);
                            q = s.write;
                            m = q < s.read ? s.read - q - 1 : s.end - q;
                            if (q == s.end && s.read != 0) {
                                q = 0;
                                m = q < s.read ? s.read - q - 1 : s.end - q;
                            }
                            if (m == 0) {
                                s.bitb = b;
                                s.bitk = k;
                                z.avail_in = n;
                                z.total_in += p - z.next_in_index;
                                z.next_in_index = p;
                                s.write = q;
                                return s.inflate_flush(z, r);
                            }
                        }
                    }
                    r = this.Z_OK;
                    s.window[q++] = this.lit;
                    m--;
                    this.mode = this.START;
                    break;
                case this.WASH:
                    if (k > 7) {
                        k -= 8;
                        n++;
                        p--;
                    }
                    s.write = q;
                    r = s.inflate_flush(z, r);
                    q = s.write;
                    m = q < s.read ? s.read - q - 1 : s.end - q;
                    if (s.read != s.write) {
                        s.bitb = b;
                        s.bitk = k;
                        z.avail_in = n;
                        z.total_in += p - z.next_in_index;
                        z.next_in_index = p;
                        s.write = q;
                        return s.inflate_flush(z, r);
                    }
                    this.mode = this.END;
                case this.END:
                    r = this.Z_STREAM_END;
                    s.bitb = b;
                    s.bitk = k;
                    z.avail_in = n;
                    z.total_in += p - z.next_in_index;
                    z.next_in_index = p;
                    s.write = q;
                    return s.inflate_flush(z, r);
                case this.BADCODE:
                    r = this.Z_DATA_ERROR;
                    s.bitb = b;
                    s.bitk = k;
                    z.avail_in = n;
                    z.total_in += p - z.next_in_index;
                    z.next_in_index = p;
                    s.write = q;
                    return s.inflate_flush(z, r);
                default:
                    r = this.Z_STREAM_ERROR;
                    s.bitb = b;
                    s.bitk = k;
                    z.avail_in = n;
                    z.total_in += p - z.next_in_index;
                    z.next_in_index = p;
                    s.write = q;
                    return s.inflate_flush(z, r);
            }
        }
    }
    free(z) {
    }
    inflate_fast(bl, bd, tl, tl_index, td, td_index, s, z) {
        let t;
        let tp;
        let tp_index;
        let e;
        let b;
        let k;
        let p;
        let n;
        let q;
        let m;
        let ml;
        let md;
        let c;
        let d;
        let r;
        p = z.next_in_index;
        n = z.avail_in;
        b = s.bitb;
        k = s.bitk;
        q = s.write;
        m = q < s.read ? s.read - q - 1 : s.end - q;
        ml = InfCodes.inflate_mask[bl];
        md = InfCodes.inflate_mask[bd];
        do {
            while (k < (20)) {
                n--;
                b = (b | (z.next_in[p++] & 0xff) << k) ;
                k += 8;
            }
            t = (b & ml) ;
            tp = tl;
            tp_index = tl_index;
            if ((e = tp[(tp_index + t) * 3]) == 0) {
                b = (b >> (tp[(tp_index + t) * 3 + 1])) ;
                k -= (tp[(tp_index + t) * 3 + 1]);
                s.window[q++] = (tp[(tp_index + t) * 3 + 2]) & 255;
                m--;
                continue;
            }
            do {
                b = (b >> (tp[(tp_index + t) * 3 + 1])) ;
                k -= (tp[(tp_index + t) * 3 + 1]);
                if (((e & 16) ) != 0) {
                    e = (e & 15) ;
                    c = tp[(tp_index + t) * 3 + 2] + ((b & InfCodes.inflate_mask[e]) & 0xFFFFFFFF );
                    b = (b >> e) ;
                    k -= e;
                    while (k < (15)) {
                        n--;
                        b = (b | (z.next_in[p++] & 0xff) << k) ;
                        k += 8;
                    }
                    t = (b & md) ;
                    tp = td;
                    tp_index = td_index;
                    e = tp[(tp_index + t) * 3];
                    do {
                        b = (b >> (tp[(tp_index + t) * 3 + 1])) ;
                        k -= (tp[(tp_index + t) * 3 + 1]);
                        if (((e & 16) ) != 0) {
                            e = (e & 15) ;
                            while (k < (e)) {
                                n--;
                                b = (b | (z.next_in[p++] & 0xff) << k) ;
                                k += 8;
                            }
                            d = tp[(tp_index + t) * 3 + 2] + ((b & InfCodes.inflate_mask[e]) );
                            b = (b >> (e)) ;
                            k -= (e);
                            m -= c;
                            if (q >= d) {
                                r = q - d;
                                if (q - r > 0 && 2 > (q - r)) {
                                    s.window[q++] = s.window[r++];
                                    c--;
                                    s.window[q++] = s.window[r++];
                                    c--;
                                }
                                else {
                                    s.window = ExtendedArray.Copy(s.window, r, s.window, q, 2);
                                    q += 2;
                                    r += 2;
                                    c -= 2;
                                }
                            }
                            else {
                                r = q - d;
                                do {
                                    r += s.end;
                                } while (r < 0);
                                e = s.end - r;
                                if (c > e) {
                                    c -= e;
                                    if (q - r > 0 && e > (q - r)) {
                                        do {
                                            s.window[q++] = s.window[r++];
                                        } while (--e != 0);
                                    }
                                    else {
                                        s.window = ExtendedArray.Copy(s.window, r, s.window, q, e);
                                        q += e;
                                        r += e;
                                        e = 0;
                                    }
                                    r = 0;
                                }
                            }
                            if (q - r > 0 && c > (q - r)) {
                                do {
                                    s.window[q++] = s.window[r++];
                                } while (--c != 0);
                            }
                            else {
                                s.window = ExtendedArray.Copy(s.window, r, s.window, q, c);
                                q += c;
                                r += c;
                                c = 0;
                            }
                            break;
                        }
                        else if (((e & 64) ) == 0) {
                            t += tp[(tp_index + t) * 3 + 2];
                            t += ((b & InfCodes.inflate_mask[e]) );
                            e = tp[(tp_index + t) * 3];
                        }
                        else {
                            z.msg = "invalid distance code";
                            c = z.avail_in - n;
                            c = ((k >> 3) ) < c ? ((k >> 3) ) : c;
                            n += c;
                            p -= c;
                            k -= ((c << 3) );
                            s.bitb = b;
                            s.bitk = k;
                            z.avail_in = n;
                            z.total_in += p - z.next_in_index;
                            z.next_in_index = p;
                            s.write = q;
                            return this.Z_DATA_ERROR;
                        }
                    } while (true);
                    break;
                }
                if (((e & 64) ) == 0) {
                    t += tp[(tp_index + t) * 3 + 2];
                    t += ((b & InfCodes.inflate_mask[e]) );
                    if ((e = tp[(tp_index + t) * 3]) == 0) {
                        b = (b >> (tp[(tp_index + t) * 3 + 1])) ;
                        k -= (tp[(tp_index + t) * 3 + 1]);
                        s.window[q++] = (tp[(tp_index + t) * 3 + 2]) & 255;
                        m--;
                        break;
                    }
                }
                else if (((e & 32) ) != 0) {
                    c = z.avail_in - n;
                    c = ((k >> 3) ) < c ? ((k >> 3) ) : c;
                    n += c;
                    p -= c;
                    k -= (c << 3) ;
                    s.bitb = b;
                    s.bitk = k;
                    z.avail_in = n;
                    z.total_in += p - z.next_in_index;
                    z.next_in_index = p;
                    s.write = q;
                    return this.Z_STREAM_END;
                }
                else {
                    z.msg = "invalid literal/length code";
                    c = z.avail_in - n;
                    c = ((k >> 3) ) < c ? ((k >> 3) ) : c;
                    n += c;
                    p -= c;
                    k -= (c << 3) ;
                    s.bitb = b;
                    s.bitk = k;
                    z.avail_in = n;
                    z.total_in += p - z.next_in_index;
                    z.next_in_index = p;
                    s.write = q;
                    return this.Z_DATA_ERROR;
                }
            } while (true);
        } while (m >= 258 && n >= 10);
        c = z.avail_in - n;
        c = ((k >> 3) ) < c ? ((k >> 3) ) : c;
        n += c;
        p -= c;
        k -= ((c << 3) );
        s.bitb = b;
        s.bitk = k;
        z.avail_in = n;
        z.total_in += p - z.next_in_index;
        z.next_in_index = p;
        s.write = q;
        return this.Z_OK;
    }
}
InfCodes.inflate_mask = [0x00000000, 0x00000001, 0x00000003, 0x00000007, 0x0000000f, 0x0000001f, 0x0000003f, 0x0000007f, 0x000000ff, 0x000001ff, 0x000003ff, 0x000007ff, 0x00000fff, 0x00001fff, 0x00003fff, 0x00007fff, 0x0000ffff];

class Tree {
    constructor() {
        this.MAX_BITS = 15;
        this.BL_CODES = 19;
        this.D_CODES = 30;
        this.LITERALS = 256;
        this.LENGTH_CODES = 29;
        this.L_CODES = (this.LITERALS + 1 + this.LENGTH_CODES);
        this.HEAP_SIZE = (2 * this.L_CODES + 1);
        this.MAX_BL_BITS = 7;
        this.END_BLOCK = 256;
        this.REP_3_6 = 16;
        this.REPZ_3_10 = 17;
        this.REPZ_11_138 = 18;
        this.Buf_size = 8 * 2;
        this.DIST_CODE_LEN = 512;
    }
    static d_code(dist) {
        return ((dist) < 256 ? Tree._dist_code[dist] : Tree._dist_code[256 + (SupportClass.URShift((dist), 7))]);
    }
    gen_bitlen(s) {
        let stree = this.stat_desc.static_tree;
        let extra = this.stat_desc.extra_bits;
        let base_Renamed = this.stat_desc.extra_base;
        let max_length = this.stat_desc.max_length;
        let h;
        let n, m;
        let bits;
        let xbits;
        let f;
        let overflow = 0;
        for (bits = 0; bits <= this.MAX_BITS; bits++)
            s.bl_count[bits] = 0;
        this.dyn_tree[s.heap[s.heap_max] * 2 + 1] = 0;
        for (h = s.heap_max + 1; h < this.HEAP_SIZE; h++) {
            n = s.heap[h];
            bits = this.dyn_tree[this.dyn_tree[n * 2 + 1] * 2 + 1] + 1;
            if (bits > max_length) {
                bits = max_length;
                overflow++;
            }
            this.dyn_tree[n * 2 + 1] = bits & 0xFFFF;
            if (n > this.max_code)
                continue;
            s.bl_count[bits]++;
            xbits = 0;
            if (n >= base_Renamed)
                xbits = extra[n - base_Renamed];
            f = this.dyn_tree[n * 2];
            s.opt_len += f * (bits + xbits);
            if (stree != null)
                s.static_len += f * (stree[n * 2 + 1] + xbits);
        }
        if (overflow == 0)
            return;
        do {
            bits = max_length - 1;
            while (s.bl_count[bits] == 0)
                bits--;
            s.bl_count[bits]--;
            s.bl_count[bits + 1] = (s.bl_count[bits + 1] + 2) & 0xFFFF;
            s.bl_count[max_length]--;
            overflow -= 2;
        } while (overflow > 0);
        for (bits = max_length; bits != 0; bits--) {
            n = s.bl_count[bits];
            while (n != 0) {
                m = s.heap[--h];
                if (m > this.max_code)
                    continue;
                if (this.dyn_tree[m * 2 + 1] != bits) {
                    s.opt_len = (s.opt_len + ((bits & 0xFFFFFFFFFFFFFFFF) - (this.dyn_tree[m * 2 + 1] & 0xFFFFFFFFFFFFFFFF)) * (this.dyn_tree[m * 2] & 0xFFFFFFFFFFFFFFFF)) & 0xFFFFFFFF;
                    this.dyn_tree[m * 2 + 1] = bits & 0xFFFF;
                }
                n--;
            }
        }
    }
    build_tree(s) {
        let stree = this.stat_desc.static_tree;
        let elems = this.stat_desc.elems;
        let n, m;
        let max_code = -1;
        let node;
        s.heap_len = 0;
        s.heap_max = this.HEAP_SIZE;
        for (n = 0; n < elems; n++) {
            if (this.dyn_tree[n * 2] != 0) {
                s.heap[++s.heap_len] = max_code = n;
                s.depth[n] = 0;
            }
            else {
                this.dyn_tree[n * 2 + 1] = 0;
            }
        }
        while (s.heap_len < 2) {
            node = s.heap[++s.heap_len] = (max_code < 2 ? ++max_code : 0);
            this.dyn_tree[node * 2] = 1;
            s.depth[node] = 0;
            s.opt_len--;
            if (stree != null)
                s.static_len -= stree[node * 2 + 1];
        }
        this.max_code = max_code;
        for (n = Math.floor(s.heap_len / 2); n >= 1; n--)
            s.pqdownheap(this.dyn_tree, n);
        node = elems;
        do {
            n = s.heap[1];
            s.heap[1] = s.heap[s.heap_len--];
            s.pqdownheap(this.dyn_tree, 1);
            m = s.heap[1];
            s.heap[--s.heap_max] = n;
            s.heap[--s.heap_max] = m;
            this.dyn_tree[node * 2] = (this.dyn_tree[n * 2] + this.dyn_tree[m * 2]) & 0xFFFF;
            s.depth[node] = (Math.max((s.depth[n] & 255), (s.depth[m] & 255)) + 1) & 255;
            this.dyn_tree[n * 2 + 1] = this.dyn_tree[m * 2 + 1] = node & 0xFFFF;
            s.heap[1] = node++;
            s.pqdownheap(this.dyn_tree, 1);
        } while (s.heap_len >= 2);
        s.heap[--s.heap_max] = s.heap[1];
        this.gen_bitlen(s);
        this.dyn_tree = this.gen_codes(this.dyn_tree, max_code, s.bl_count);
    }
    gen_codes(tree, max_code, bl_count) {
        let next_code = [];
        let code = 0;
        let bits;
        let n;
        for (bits = 1; bits <= this.MAX_BITS; bits++) {
            next_code[bits] = code = ((code + bl_count[bits - 1]) << 1) & 0xFFFF ;
        }
        for (n = 0; n <= max_code; n++) {
            let len = tree[n * 2 + 1];
            if (len == 0)
                continue;
            tree[n * 2] = (this.bi_reverse(next_code[len]++, len)) & 0xFFFF;
        }
        return tree;
    }
    bi_reverse(code, len) {
        let res = 0;
        do {
            res = (res | code & 1) ;
            code = SupportClass.URShift(code, 1);
            res = (res << 1) ;
        } while (--len > 0);
        return SupportClass.URShift(res, 1);
    }
}
Tree.extra_lbits = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
Tree.extra_dbits = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
Tree.extra_blbits = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7];
Tree.bl_order = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
Tree._dist_code = [0, 1, 2, 3, 4, 4, 5, 5, 6, 6, 6, 6, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 0, 0, 16, 17, 18, 18, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29,
    29, 29, 29, 29, 29, 29, 29, 29, 29];
Tree._length_code = [0, 1, 2, 3, 4, 5, 6, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 12, 12, 13, 13, 13, 13, 14, 14, 14, 14, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 28];
Tree.base_length = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 0];
Tree.base_dist = [0, 1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256, 384, 512, 768, 1024, 1536, 2048, 3072, 4096, 6144, 8192, 12288, 16384, 24576];


class StaticTree {
    constructor(static_tree, extra_bits, extra_base, elems, max_length) {
        this.MAX_BITS = 15;
        this.BL_CODES = 19;
        this.D_CODES = 30;
        this.LITERALS = 256;
        this.LENGTH_CODES = 29;
        this.L_CODES = (this.LITERALS + 1 + this.LENGTH_CODES);
        this.MAX_BL_BITS = 7;
        
            this.static_tree = static_tree;
            this.extra_bits = extra_bits;
            this.extra_base = extra_base;
            this.elems = elems;
            this.max_length = max_length;
    }
}
StaticTree.static_ltree = [12, 8, 140, 8, 76, 8, 204, 8, 44, 8, 172, 8, 108, 8, 236, 8, 28, 8, 156, 8, 92, 8, 220, 8, 60, 8, 188, 8, 124, 8, 252, 8, 2, 8, 130, 8, 66, 8, 194, 8, 34, 8, 162, 8, 98, 8, 226, 8, 18, 8, 146, 8, 82, 8, 210, 8, 50, 8, 178, 8, 114, 8, 242, 8, 10, 8, 138, 8, 74, 8, 202, 8, 42, 8, 170, 8, 106, 8, 234, 8, 26, 8, 154, 8, 90, 8, 218, 8, 58, 8, 186, 8, 122, 8, 250, 8, 6, 8, 134, 8, 70, 8, 198, 8, 38, 8, 166, 8, 102, 8, 230, 8, 22, 8, 150, 8, 86, 8, 214, 8, 54, 8, 182, 8, 118, 8, 246, 8, 14, 8, 142, 8, 78, 8, 206, 8, 46, 8, 174, 8, 110, 8, 238, 8, 30, 8, 158, 8, 94, 8, 222, 8, 62, 8, 190, 8, 126, 8, 254, 8, 1, 8, 129, 8, 65, 8, 193, 8, 33, 8, 161, 8, 97, 8, 225, 8, 17, 8, 145, 8, 81, 8, 209, 8, 49, 8, 177, 8, 113, 8, 241, 8, 9, 8, 137, 8, 73, 8, 201, 8, 41, 8, 169, 8, 105, 8, 233, 8, 25, 8, 153, 8, 89, 8, 217, 8, 57, 8, 185, 8, 121, 8, 249, 8, 5, 8, 133, 8, 69, 8, 197, 8, 37, 8, 165, 8, 101, 8, 229, 8, 21, 8, 149, 8, 85, 8, 213, 8, 53, 8, 181, 8, 117, 8, 245, 8, 13, 8, 141, 8, 77, 8, 205, 8, 45, 8, 173, 8, 109, 8, 237, 8, 29, 8, 157, 8, 93, 8, 221, 8, 61, 8, 189, 8, 125, 8, 253, 8, 19, 9, 275, 9, 147, 9, 403, 9, 83, 9, 339, 9, 211, 9, 467, 9, 51, 9, 307, 9, 179, 9, 435, 9, 115, 9, 371, 9, 243, 9, 499, 9, 11, 9, 267, 9, 139, 9, 395, 9, 75, 9, 331, 9, 203, 9, 459, 9, 43, 9, 299, 9, 171, 9, 427, 9, 107, 9, 363, 9, 235, 9, 491, 9, 27, 9, 283, 9, 155, 9, 411, 9, 91, 9, 347, 9, 219, 9, 475, 9, 59, 9, 315, 9, 187, 9, 443, 9, 123, 9, 379, 9, 251, 9, 507, 9, 7, 9, 263, 9, 135, 9, 391, 9, 71, 9, 327, 9, 199, 9, 455, 9, 39, 9, 295, 9, 167, 9, 423, 9, 103, 9, 359, 9, 231, 9, 487, 9, 23, 9, 279, 9, 151, 9, 407, 9, 87, 9, 343, 9, 215, 9, 471, 9, 55, 9, 311, 9, 183, 9, 439, 9, 119, 9, 375, 9, 247, 9, 503, 9, 15, 9, 271, 9, 143, 9, 399, 9, 79, 9, 335, 9, 207, 9, 463, 9, 47, 9, 303, 9, 175, 9, 431, 9, 111, 9, 367, 9, 239, 9, 495, 9, 31, 9, 287, 9, 159, 9, 415, 9, 95, 9, 351, 9, 223, 9, 479, 9, 63, 9, 319, 9, 191, 9, 447, 9, 127, 9, 383, 9, 255, 9, 511, 9, 0, 7, 64, 7,
    32, 7, 96, 7, 16, 7, 80, 7, 48, 7, 112, 7, 8, 7, 72, 7, 40, 7, 104, 7, 24, 7, 88, 7, 56, 7, 120, 7, 4, 7, 68, 7, 36, 7, 100, 7, 20, 7, 84, 7, 52, 7, 116, 7, 3, 8, 131, 8, 67, 8, 195, 8, 35, 8, 163, 8, 99, 8, 227, 8];
StaticTree.static_dtree = [0, 5, 16, 5, 8, 5, 24, 5, 4, 5, 20, 5, 12, 5, 28, 5, 2, 5, 18, 5, 10, 5, 26, 5, 6, 5, 22, 5, 14, 5, 30, 5, 1, 5, 17, 5, 9, 5, 25, 5, 5, 5, 21, 5, 13, 5, 29, 5, 3, 5, 19, 5, 11, 5, 27, 5, 7, 5, 23, 5];

StaticTree.static_l_desc = new StaticTree(StaticTree.static_ltree, Tree.extra_lbits, /*this.LITERALS + 1*/ 257, /*this.L_CODES*/ 286 , /*this.MAX_BITS*/ 15);
StaticTree.static_d_desc = new StaticTree(StaticTree.static_dtree, Tree.extra_dbits, 0, /*this.D_CODES*/ 30, /*this.MAX_BITS*/ 15);
StaticTree.static_bl_desc = new StaticTree(null, Tree.extra_blbits, 0, /*this.BL_CODES*/ 19, /*this.MAX_BL_BITS*/ 7);

class SupportClass {
    static Identity(literal) {
        return literal;
    }
    ;
    static URShift(number1, bits) {
        let bits1 = bits & 0xFFFFFFFF;
        if (number1 >= 0)
            return number1 >> bits1;
        else
            return (number1 >> bits1) + (2 << ~bits1);
    }
    ;
    static ReadInput(sourceStream, target, start, count) {
        if (target.length == 0)
            return 0;
        let receiver = [];
        receiver = ExtendedArray.Copy(sourceStream, start, receiver, 0, count);
        let bytesRead = receiver.length;
        if (bytesRead == 0)
            return -1;
        for (let i = start; i < start + bytesRead; i++)
            target[i] = receiver[i] & 255;
        return bytesRead;
    }

    static CopyObject(object1, objectToCopy) {
        for (let prop in objectToCopy)
        {
            if (object1.hasOwnProperty(prop)) {
                object1[prop] = objectToCopy[prop];
            }
        }
    }
}
class Config {
    constructor(good_length, max_lazy, nice_length, max_chain, func) {
        this.good_length = good_length;
        this.max_lazy = max_lazy;
        this.nice_length = nice_length;
        this.max_chain = max_chain;
        this.func = func;
    }
}
class Deflate {
    constructor() {
        Deflate.object = this;
        this.MAX_MEM_LEVEL = 9;
        this.Z_DEFAULT_COMPRESSION = -1;
        this.MAX_WBITS = 15;
        this.DEF_MEM_LEVEL = 8;
        this.STORED = 0;
        this.FAST = 1;
        this.SLOW = 2;
        this.config_table = [new Config(0, 0, 0, 0, this.STORED), new Config(4, 4, 8, 4, this.FAST), new Config(4, 5, 16, 8, this.FAST), new Config(4, 6, 32, 32, this.FAST),
            new Config(4, 4, 16, 16, this.SLOW), new Config(8, 16, 32, 32, this.SLOW), new Config(8, 16, 128, 128, this.SLOW), new Config(8, 32, 128, 256, this.SLOW),
            new Config(32, 128, 258, 1024, this.SLOW), new Config(32, 258, 258, 4096, this.SLOW)];
        this.NeedMore = 0;
        this.BlockDone = 1;
        this.FinishStarted = 2;
        this.FinishDone = 3;
        this.PRESET_DICT = 0x20;
        this.Z_FILTERED = 1;
        this.Z_HUFFMAN_ONLY = 2;
        this.Z_DEFAULT_STRATEGY = 0;
        this.Z_NO_FLUSH = 0;
        this.Z_PARTIAL_FLUSH = 1;
        this.Z_SYNC_FLUSH = 2;
        this.Z_FULL_FLUSH = 3;
        this.Z_FINISH = 4;
        this.Z_OK = 0;
        this.Z_STREAM_END = 1;
        this.Z_NEED_DICT = 2;
        this.Z_ERRNO = -1;
        this.Z_STREAM_ERROR = -2;
        this.Z_DATA_ERROR = -3;
        this.Z_MEM_ERROR = -4;
        this.Z_BUF_ERROR = -5;
        this.Z_VERSION_ERROR = -6;
        this.INIT_STATE = 42;
        this.BUSY_STATE = 113;
        this.FINISH_STATE = 666;
        this.Z_DEFLATED = 8;
        this.STORED_BLOCK = 0;
        this.STATIC_TREES = 1;
        this.DYN_TREES = 2;
        this.Z_BINARY = 0;
        this.Z_ASCII = 1;
        this.Z_UNKNOWN = 2;
        this.Buf_size = 8 * 2;
        this.REP_3_6 = 16;
        this.REPZ_3_10 = 17;
        this.REPZ_11_138 = 18;
        this.MIN_MATCH = 3;
        this.MAX_MATCH = 258;
        this.MIN_LOOKAHEAD = this.MAX_MATCH + this.MIN_MATCH + 1;
        this.MAX_BITS = 15;
        this.D_CODES = 30;
        this.BL_CODES = 19;
        this.LENGTH_CODES = 29;
        this.LITERALS = 256;
        this.L_CODES = this.LITERALS + 1 + this.LENGTH_CODES;
        this.HEAP_SIZE = 2 * this.L_CODES + 1;
        this.END_BLOCK = 256;
        this.l_desc = new Tree();
        this.d_desc = new Tree();
        this.bl_desc = new Tree();
        this.bl_count = [];
        this.heap = [];
        this.depth = [];
        this.dyn_ltree = [];
        this.dyn_dtree = [];
        this.bl_tree = [];

        this.compareServerDeflateLoopData = false;

        let dyn_ltreeLength = (this.HEAP_SIZE * 2);
        let dyn_dtreeLength = (((2 * this.D_CODES) + 1) * 2);
        let bl_treeLength = (((2 * this.BL_CODES) + 1) * 2);
        let bl_countLength = (this.MAX_BITS + 1);
        let heapLength = ((2 * this.L_CODES) + 1);
        let depthLength = ((2 * this.L_CODES) + 1);

        let largestLength = Math.max(dyn_ltreeLength, dyn_dtreeLength, bl_treeLength, bl_countLength, heapLength, depthLength);

        for (let i = 0; i < largestLength; i++) {
            if (i < dyn_ltreeLength)
            {
                this.dyn_ltree[i] = 0;
            }
            if (i < dyn_dtreeLength)
            {
                this.dyn_dtree[i] = 0;
            }
            if (i < bl_treeLength)
            {
                this.bl_tree[i] = 0;
            }
            if (i < bl_countLength)
            {
                this.bl_count[i] = 0;
            }
            if (i < heapLength)
            {
                this.heap[i] = 0;
            }
            if (i < depthLength)
            {
                this.depth[i] = 0;
            }
        }
    }
    lm_init() {
        this.window_size = 2 * this.w_size;
        this.head[this.hash_size - 1] = 0;
        this.max_lazy_match = this.config_table[this.level].max_lazy;
        this.good_match = this.config_table[this.level].good_length;
        this.nice_match = this.config_table[this.level].nice_length;
        this.max_chain_length = this.config_table[this.level].max_chain;
        this.strstart = 0;
        this.block_start = 0;
        this.lookahead = 0;
        this.match_length = this.prev_length = this.MIN_MATCH - 1;
        this.match_available = 0;
        this.ins_h = 0;
    }
    tr_init() {
        this.l_desc.dyn_tree = this.dyn_ltree;
        this.l_desc.stat_desc = StaticTree.static_l_desc;
        this.d_desc.dyn_tree = this.dyn_dtree;
        this.d_desc.stat_desc = StaticTree.static_d_desc;
        this.bl_desc.dyn_tree = this.bl_tree;
        this.bl_desc.stat_desc = StaticTree.static_bl_desc;
        this.bi_buf = 0;
        this.bi_valid = 0;
        this.last_eob_len = 8;
        this.init_block();
    }
    init_block() {
        for (let i = 0; i < this.L_CODES; i++)
            this.dyn_ltree[i * 2] = 0;
        for (let i = 0; i < this.D_CODES; i++)
            this.dyn_dtree[i * 2] = 0;
        for (let i = 0; i < this.BL_CODES; i++)
            this.bl_tree[i * 2] = 0;
        this.dyn_ltree[this.END_BLOCK * 2] = 1;
        this.opt_len = this.static_len = 0;
        this.last_lit = this.matches = 0;
    }
    pqdownheap(tree, k) {
        let v = this.heap[k];
        let j = (k << 1) ;
        while (j <= this.heap_len) {
            if (j < this.heap_len && this.smaller(tree, this.heap[j + 1], this.heap[j], this.depth)) {
                j++;
            }
            if (this.smaller(tree, v, this.heap[j], this.depth))
                break;
            this.heap[k] = this.heap[j];
            k = j;
            j = (j << 1) ;
        }
        this.heap[k] = v;
    }
    smaller(tree, n, m, depth) {
        return (tree[n * 2] < tree[m * 2] || (tree[n * 2] == tree[m * 2] && depth[n] <= depth[m]));
    }
    scan_tree(tree, max_code) {
        let n;
        let prevlen = -1;
        let curlen;
        let nextlen = tree[0 * 2 + 1];
        let count = 0;
        let max_count = 7;
        let min_count = 4;
        if (nextlen == 0) {
            max_count = 138;
            min_count = 3;
        }
        tree[(max_code + 1) * 2 + 1] = SupportClass.Identity(0xffff) & 0xffff ;
        for (n = 0; n <= max_code; n++) {
            curlen = nextlen;
            nextlen = tree[(n + 1) * 2 + 1];
            if (++count < max_count && curlen == nextlen) {
                continue;
            }
            else if (count < min_count) {
                this.bl_tree[curlen * 2] = (this.bl_tree[curlen * 2] + count) & 0xffff;
            }
            else if (curlen != 0) {
                if (curlen != prevlen)
                    this.bl_tree[curlen * 2]++;
                this.bl_tree[this.REP_3_6 * 2]++;
            }
            else if (count <= 10) {
                this.bl_tree[this.REPZ_3_10 * 2]++;
            }
            else {
                this.bl_tree[this.REPZ_11_138 * 2]++;
            }
            count = 0;
            prevlen = curlen;
            if (nextlen == 0) {
                max_count = 138;
                min_count = 3;
            }
            else if (curlen == nextlen) {
                max_count = 6;
                min_count = 3;
            }
            else {
                max_count = 7;
                min_count = 4;
            }
        }
        return tree;
    }
    build_bl_tree() {
        let max_blindex;
        this.dyn_ltree = this.scan_tree(this.dyn_ltree, this.l_desc.max_code);
        this.dyn_dtree = this.scan_tree(this.dyn_dtree, this.d_desc.max_code);
        this.bl_desc.build_tree(this);


        for (max_blindex = this.BL_CODES - 1; max_blindex >= 3; max_blindex--) {

            if (this.bl_tree[Tree.bl_order[max_blindex] * 2 + 1] != 0)
                break;
        }
        this.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
        return max_blindex;
    }
    send_all_trees(lcodes, dcodes, blcodes) {
        let rank;
        this.send_bits(lcodes - 257, 5);
        this.send_bits(dcodes - 1, 5);
        this.send_bits(blcodes - 4, 4);
        for (rank = 0; rank < blcodes; rank++) {
            this.send_bits(this.bl_tree[Tree.bl_order[rank] * 2 + 1], 3);
        }
        this.send_tree(this.dyn_ltree, lcodes - 1);
        this.send_tree(this.dyn_dtree, dcodes - 1);
    }
    send_tree(tree, max_code) {
        let n;
        let prevlen = -1;
        let curlen;
        let nextlen = tree[0 * 2 + 1];
        let count = 0;
        let max_count = 7;
        let min_count = 4;
        if (nextlen == 0) {
            max_count = 138;
            min_count = 3;
        }
        for (n = 0; n <= max_code; n++) {
            curlen = nextlen;
            nextlen = tree[(n + 1) * 2 + 1];
            if (++count < max_count && curlen == nextlen) {
                continue;
            }
            else if (count < min_count) {
                do {
                    this.send_code(curlen, this.bl_tree);
                } while (--count != 0);
            }
            else if (curlen != 0) {
                if (curlen != prevlen) {
                    this.send_code(curlen, this.bl_tree);
                    count--;
                }
                this.send_code(this.REP_3_6, this.bl_tree);
                this.send_bits(count - 3, 2);
            }
            else if (count <= 10) {
                this.send_code(this.REPZ_3_10, this.bl_tree);
                this.send_bits(count - 3, 3);
            }
            else {
                this.send_code(this.REPZ_11_138, this.bl_tree);
                this.send_bits(count - 11, 7);
            }
            count = 0;
            prevlen = curlen;
            if (nextlen == 0) {
                max_count = 138;
                min_count = 3;
            }
            else if (curlen == nextlen) {
                max_count = 6;
                min_count = 3;
            }
            else {
                max_count = 7;
                min_count = 4;
            }
        }
    }
    put_byte(p, start = undefined, len = undefined) {
        if (start != undefined && len != undefined) {
            this.pending_buf = ExtendedArray.Copy(p, start, this.pending_buf, this.pending, len);
            this.pending += len;
        }
        else {
            this.pending_buf[this.pending++] = p;
        }
    }
    ;
    put_short(w) {
        this.put_byte(w & 255);
        this.put_byte((SupportClass.URShift(w, 8)) & 255);
    }
    ;
    putShortMSB(b) {
        this.put_byte((b >> 8) & 255);
        this.put_byte(b & 255);
    }
    ;
    send_code(c, tree) {
        this.send_bits((tree[c * 2] & 0xffff) , (tree[c * 2 + 1] & 0xffff) );
    }
    ;
    send_bits(value_Renamed, length) {
        let len = length;
        if (this.bi_valid > (this.Buf_size & 0xFFFFFFFF) - len) {
            let val = value_Renamed;
            this.bi_buf = (((this.bi_buf & 0xffff) >>> 0) | (((val << this.bi_valid) & 0xffff) >>> 0)) & 0xffff ;
            this.put_short(this.bi_buf);
            this.bi_buf = (SupportClass.URShift(val, (this.Buf_size - this.bi_valid))) & 0xffff ;
            this.bi_valid += len - this.Buf_size;
        }
        else {
            let originalBi_buf = this.bi_buf;
            this.bi_buf = (((this.bi_buf & 0xffff) >>> 0) | ((((value_Renamed) << this.bi_valid) & 0xffff) >>> 0)) & 0xffff;

            this.bi_valid += len;
        }
    }
    ;
    _tr_align() {
        this.send_bits((this.STATIC_TREES << 1) , 3);
        this.send_code(this.END_BLOCK, StaticTree.static_ltree);
        this.bi_flush();
        if (1 + this.last_eob_len + 10 - this.bi_valid < 9) {
            this.send_bits((this.STATIC_TREES << 1) , 3);
            this.send_code(this.END_BLOCK, StaticTree.static_ltree);
            this.bi_flush();
        }
        this.last_eob_len = 7;
    }
    _tr_tally(dist, lc) {
        this.pending_buf[this.d_buf + this.last_lit * 2] = (SupportClass.URShift(dist, 8)) & 255;
        this.pending_buf[this.d_buf + this.last_lit * 2 + 1] = dist & 255;
        this.pending_buf[this.l_buf + this.last_lit] = lc & 255;
        this.last_lit++;
        if (dist == 0) {
            this.dyn_ltree[lc * 2]++;
        }
        else {
            this.matches++;
            dist--;
            this.dyn_ltree[(Tree._length_code[lc] + this.LITERALS + 1) * 2]++;
            this.dyn_dtree[Tree.d_code(dist) * 2]++;
        }
        if (((this.last_lit & 0x1fff) ) == 0 && this.level > 2) {
            let out_length = this.last_lit * 8;
            let in_length = this.strstart - this.block_start;
            let dcode;
            for (dcode = 0; dcode < this.D_CODES; dcode++) {
                out_length = (out_length + (this.dyn_dtree[dcode * 2] & 0xFFFFFFFF) * (5 + Tree.extra_dbits[dcode])) & 0xFFFFFFFF;
            }
            out_length = SupportClass.URShift(out_length, 3);
            if ((this.matches < (Math.floor(this.last_lit / 2))) && out_length < Math.floor(in_length / 2))
                return true;
        }
        return (this.last_lit == this.lit_bufsize - 1);
    }
    compress_block(ltree, dtree) {
        let dist;
        let lc;
        let lx = 0;
        let code;
        let extra;
        let iterationsCount = 0;
        if (this.last_lit != 0) {
            do {
                dist = (((this.pending_buf[this.d_buf + lx * 2] << 8) & 0xff00) | (this.pending_buf[this.d_buf + lx * 2 + 1] & 0xff)) ;
                lc = ((this.pending_buf[this.l_buf + lx]) & 0xff) ;
                lx++;
                iterationsCount++;
                if (dist == 0) {
                    this.send_code(lc, ltree);
                }
                else {
                    code = Tree._length_code[lc];
                    this.send_code(code + this.LITERALS + 1, ltree);
                    extra = Tree.extra_lbits[code];
                    if (extra != 0) {
                        lc -= Tree.base_length[code];
                        this.send_bits(lc, extra);
                    }
                    dist--;
                    code = Tree.d_code(dist);
                    this.send_code(code, dtree);
                    extra = Tree.extra_dbits[code];
                    if (extra != 0) {
                        dist -= Tree.base_dist[code];
                        this.send_bits(dist, extra);
                    }
                }
            } while (lx < this.last_lit);
        }
        this.send_code(this.END_BLOCK, ltree);
        this.last_eob_len = ltree[this.END_BLOCK * 2 + 1];
    }
    set_data_type() {
        let n = 0;
        let ascii_freq = 0;
        let bin_freq = 0;
        while (n < 7) {
            bin_freq += this.dyn_ltree[n * 2];
            n++;
        }
        while (n < 128) {
            ascii_freq += this.dyn_ltree[n * 2];
            n++;
        }
        while (n < this.LITERALS) {
            bin_freq += this.dyn_ltree[n * 2];
            n++;
        }
        this.data_type = (bin_freq > (SupportClass.URShift(ascii_freq, 2)) ? this.Z_BINARY : this.Z_ASCII) & 255;
    }
    bi_flush() {
        if (this.bi_valid == 16) {
            this.put_short(this.bi_buf);
            this.bi_buf = 0;
            this.bi_valid = 0;
        }
        else if (this.bi_valid >= 8) {
            this.put_byte((this.bi_buf) & 255);
            this.bi_buf = (SupportClass.URShift(this.bi_buf, 8) & 0xffff);
            this.bi_valid -= 8;
        }
    }
    bi_windup() {
        if (this.bi_valid > 8) {
            this.put_short(this.bi_buf);
        }
        else if (this.bi_valid > 0) {
            this.put_byte((this.bi_buf) & 255);
        }
        this.bi_buf = 0;
        this.bi_valid = 0;
    }
    copy_block(buf, len, header) {
        this.bi_windup();
        this.last_eob_len = 8;
        if (header) {
            this.put_short(len & 0xffff);
            this.put_short((~len) & 0xffff );
        }
        this.put_byte(this.window, buf, len);
    }
    flush_block_only(eof) {
        this._tr_flush_block(this.block_start >= 0 ? this.block_start : -1, this.strstart - this.block_start, eof);
        this.block_start = this.strstart;
        this.strm.flush_pending();
    }
    deflate_stored(flush) {
        let max_block_size = 0xffff;
        let max_start;
        if (max_block_size > this.pending_buf_size - 5) {
            max_block_size = this.pending_buf_size - 5;
        }
        while (true) {
            if (this.lookahead <= 1) {
                this.fill_window();
                if (this.lookahead == 0 && flush == this.Z_NO_FLUSH)
                    return this.NeedMore;
                if (this.lookahead == 0)
                    break;
            }
            this.strstart += this.lookahead;
            this.lookahead = 0;
            max_start = this.block_start + max_block_size;
            if (this.strstart == 0 || this.strstart >= max_start) {
                this.lookahead = (this.strstart - max_start) & 0xFFFFFFFF;
                this.strstart = max_start & 0xFFFFFFFF;
                this.flush_block_only(false);
                if (this.strm.avail_out == 0)
                    return this.NeedMore;
            }
            if (this.strstart - this.block_start >= this.w_size - this.MIN_LOOKAHEAD) {
                this.flush_block_only(false);
                if (this.strm.avail_out == 0)
                    return this.NeedMore;
            }
        }
        this.flush_block_only(flush == this.Z_FINISH);
        if (this.strm.avail_out == 0)
            return (flush == this.Z_FINISH) ? this.FinishStarted : this.NeedMore;
        return flush == this.Z_FINISH ? this.FinishDone : this.BlockDone;
    }
    _tr_stored_block(buf, stored_len, eof) {
        this.send_bits(((this.STORED_BLOCK << 1) ) + (eof ? 1 : 0), 3);
        this.copy_block(buf, stored_len, true);
    }
    _tr_flush_block(buf, stored_len, eof) {
        let opt_lenb, static_lenb;
        let max_blindex = 0;
        if (this.level > 0) {
            if (this.data_type == this.Z_UNKNOWN)
                this.set_data_type();
            this.l_desc.build_tree(this);
            this.d_desc.build_tree(this);
            max_blindex = this.build_bl_tree();
            opt_lenb = SupportClass.URShift((this.opt_len + 3 + 7), 3);
            static_lenb = SupportClass.URShift((this.static_len + 3 + 7), 3);
            if (static_lenb <= opt_lenb)
                opt_lenb = static_lenb;
        }
        else {
            opt_lenb = static_lenb = stored_len + 5;
        }
        if (stored_len + 4 <= opt_lenb && buf != -1) {
            this._tr_stored_block(buf, stored_len, eof);
        }
        else if (static_lenb == opt_lenb) {
            this.send_bits(((this.STATIC_TREES << 1) ) + (eof ? 1 : 0), 3);
            this.compress_block(StaticTree.static_ltree, StaticTree.static_dtree);
        }
        else {
            this.send_bits(((this.DYN_TREES << 1) ) + (eof ? 1 : 0), 3);
            this.send_all_trees(this.l_desc.max_code + 1, this.d_desc.max_code + 1, max_blindex + 1);
            this.compress_block(this.dyn_ltree, this.dyn_dtree);
        }
        this.init_block();
        if (eof) {
            this.bi_windup();
        }
    }
    fill_window() {
        let n, m;
        let p;
        let more;
        do {
            more = (this.window_size - this.lookahead - this.strstart);
            if (more == 0 && this.strstart == 0 && this.lookahead == 0) {
                more = this.w_size;
            }
            else if (more == -1) {
                more--;
            }
            else if (this.strstart >= this.w_size + this.w_size - this.MIN_LOOKAHEAD) {
                this.window = ExtendedArray.Copy(this.window, this.w_size, this.window, 0, this.w_size);
                this.match_start -= this.w_size;
                this.strstart -= this.w_size;
                this.block_start -= this.w_size;
                n = this.hash_size;
                p = n;
                do {
                    m = (this.head[--p] & 0xffff) ;
                    this.head[p] = (m >= this.w_size ? (m - this.w_size) : 0) & 0xffff;
                } while (--n != 0);
                n = this.w_size;
                p = n;
                do {
                    m = (this.prev[--p] & 0xffff) ;
                    this.prev[p] = (m >= this.w_size ? (m - this.w_size) : 0) & 0xffff;
                } while (--n != 0);
                more += this.w_size;
            }
            if (this.strm.avail_in == 0)
                return;
            let result = this.strm.read_buf(this.window, this.strstart + this.lookahead, more);
            n = result.len;
            this.window = result.buf;
            this.lookahead += n;
            if (this.lookahead >= this.MIN_MATCH) {
                this.ins_h = (this.window[this.strstart] & 0xff) ;
                this.ins_h = ((((this.ins_h) << this.hash_shift) ^ (this.window[this.strstart + 1] & 0xff)) & this.hash_mask) ;
            }
        } while (this.lookahead < this.MIN_LOOKAHEAD && this.strm.avail_in != 0);
    }
    deflate_fast(flush) {
        let loopIterations = 0;
        var totalIterations = 0;
        let hash_head = 0;
        let bflush;
        
        while (true) {
            
            if (this.lookahead < this.MIN_LOOKAHEAD) {
                this.fill_window();
                
                if (this.lookahead < this.MIN_LOOKAHEAD && flush == this.Z_NO_FLUSH) {
                    return this.NeedMore;
                }
                if (this.lookahead == 0)
                    break;
            }
            if (this.lookahead >= this.MIN_MATCH) {
                this.ins_h = ((((this.ins_h) << this.hash_shift) ^ (this.window[(this.strstart) + (this.MIN_MATCH - 1)] & 0xff)) & this.hash_mask);
                
                hash_head = (this.head[this.ins_h] & 0xffff);
                
                this.prev[(this.strstart & this.w_mask) ] = this.head[this.ins_h];
                this.head[this.ins_h] = (this.strstart) & 0xffff;
            }
            if (hash_head != 0 && (((this.strstart - hash_head) & 0xffff)) <= this.w_size - this.MIN_LOOKAHEAD) {
               
                if (this.strategy != this.Z_HUFFMAN_ONLY) {
                    this.match_length = this.longest_match(hash_head);
                   
                }
            }
            if (this.match_length >= this.MIN_MATCH) {
                bflush = this._tr_tally(this.strstart - this.match_start, this.match_length - this.MIN_MATCH);
                this.lookahead -= this.match_length;
                if (this.match_length <= this.max_lazy_match && this.lookahead >= this.MIN_MATCH) {
                    this.match_length--;
                    let inner_hash_head_total = 0, inner_ins_h_total = 0, innerTotalIterations = 0;
                    do {
                        totalIterations++;
                        this.strstart++;
                        this.ins_h = (((this.ins_h << this.hash_shift) ^ (this.window[(this.strstart) + (this.MIN_MATCH - 1)] & 0xff)) & this.hash_mask) ;
                        hash_head = (this.head[this.ins_h] & 0xffff);

                        inner_hash_head_total += hash_head;
                        inner_ins_h_total += this.ins_h;
                        innerTotalIterations = totalIterations;


                        this.prev[(this.strstart & this.w_mask) ] = this.head[this.ins_h];
                        this.head[this.ins_h] = (this.strstart) & 0xffff;
                    } while (--this.match_length != 0);

                    this.strstart++;
                }
                else {
                    this.strstart += this.match_length;
                    this.match_length = 0;
                    this.ins_h = (this.window[this.strstart] & 0xff) ;
                    this.ins_h = ((((this.ins_h) << this.hash_shift) ^ (this.window[this.strstart + 1] & 0xff)) & this.hash_mask) ;
                }
            }
            else {
                bflush = this._tr_tally(0, (this.window[this.strstart] & 0xff) );
                this.lookahead--;
                this.strstart++;
            }
            if (bflush) {
                this.flush_block_only(false);
                if (this.strm.avail_out == 0)
                    return this.NeedMore;
            }
        }
        this.flush_block_only(flush == this.Z_FINISH);
        if (this.strm.avail_out == 0) {
            if (flush == this.Z_FINISH)
                return this.FinishStarted;
            else
                return this.NeedMore;
        }
        return flush == this.Z_FINISH ? this.FinishDone : this.BlockDone;
    }
    deflate_slow(flush) {
        let loopIterations = 0;
        var totalIterations = 0;
        let hash_head = 0;
        let bflush;
        
        while (true) {
            
            if (this.lookahead < this.MIN_LOOKAHEAD) {
                this.fill_window();
                
                if (this.lookahead < this.MIN_LOOKAHEAD && flush == this.Z_NO_FLUSH) {
                    return this.NeedMore;
                }
                if (this.lookahead == 0)
                    break;
            }
            if (this.lookahead >= this.MIN_MATCH) {
                this.ins_h = ((((this.ins_h) << this.hash_shift) ^ (this.window[(this.strstart) + (this.MIN_MATCH - 1)] & 0xff)) & this.hash_mask) ;
                
                hash_head = (this.head[this.ins_h] & 0xffff);
                
                this.prev[(this.strstart & this.w_mask)] = this.head[this.ins_h];
                this.head[this.ins_h] = (this.strstart) & 0xffff;
            }
            this.prev_length = this.match_length;
            this.prev_match = this.match_start;
            this.match_length = this.MIN_MATCH - 1;
            if (hash_head != 0 && this.prev_length < this.max_lazy_match && (((this.strstart - hash_head) & 0xffff) ) <= this.w_size - this.MIN_LOOKAHEAD) {

                if (this.strategy != this.Z_HUFFMAN_ONLY) {
                    this.match_length = this.longest_match(hash_head);
                    
                }
                if (this.match_length <= 5 && (this.strategy == this.Z_FILTERED || (this.match_length == this.MIN_MATCH && this.strstart - this.match_start > 4096))) {
                    this.match_length = this.MIN_MATCH - 1;
                }
            }
            if (this.prev_length >= this.MIN_MATCH && this.match_length <= this.prev_length) {
                let max_insert = this.strstart + this.lookahead - this.MIN_MATCH;
                bflush = this._tr_tally(this.strstart - 1 - this.prev_match, this.prev_length - this.MIN_MATCH);
                this.lookahead -= (this.prev_length - 1);
                this.prev_length -= 2;
                let inner_hash_head_total = 0, inner_ins_h_total = 0, innerTotalIterations = 0;
                do {
                    totalIterations++;
                    if (++this.strstart <= max_insert) {
                        this.ins_h = ((((this.ins_h) << this.hash_shift) ^ (this.window[(this.strstart) + (this.MIN_MATCH - 1)] & 0xff)) & this.hash_mask) ;
                        hash_head = (this.head[this.ins_h] & 0xffff);

                        inner_hash_head_total += hash_head;
                        inner_ins_h_total += this.ins_h;
                        innerTotalIterations = totalIterations;

                        this.prev[(this.strstart & this.w_mask) ] = this.head[this.ins_h];
                        this.head[this.ins_h] = (this.strstart) & 0xffff;
                    }
                } while (--this.prev_length != 0);

                this.match_available = 0;
                this.match_length = this.MIN_MATCH - 1;
                this.strstart++;
                if (bflush) {
                    this.flush_block_only(false);
                    if (this.strm.avail_out == 0)
                        return this.NeedMore;
                }
            }
            else if (this.match_available != 0) {
                bflush = this._tr_tally(0, (this.window[this.strstart - 1] & 0xff) );
                if (bflush) {
                    this.flush_block_only(false);
                }
                this.strstart++;
                this.lookahead--;
                if (this.strm.avail_out == 0)
                    return this.NeedMore;
            }
            else {
                this.match_available = 1;
                this.strstart++;
                this.lookahead--;
            }
        }
        if (this.match_available != 0) {
            bflush = this._tr_tally(0, (this.window[this.strstart - 1] & 0xff) );
            this.match_available = 0;
        }
        this.flush_block_only(flush == this.Z_FINISH);
        if (this.strm.avail_out == 0) {
            if (flush == this.Z_FINISH)
                return this.FinishStarted;
            else
                return this.NeedMore;
        }
        return flush == this.Z_FINISH ? this.FinishDone : this.BlockDone;
    }

    getServerDeflateLoopData()
    {
        let xmlHttpRequest = new XMLHttpRequest();
        xmlHttpRequest.onreadystatechange = function () {
            if (xmlHttpRequest.readyState == 4 && xmlHttpRequest.status == 200) {
                let deflateLoopData = JSON.parse(xmlHttpRequest.responseText).deflateLoopDataJson;
                Deflate.object.serverDeflateLoopData = deflateLoopData;
            }
        };
        xmlHttpRequest.open("POST", "/ZLib/GetDeflateLoopDataJson", true);
        xmlHttpRequest.send();
        
    }

    longest_match(cur_match) {
        let chain_length = this.max_chain_length;
        let scan = this.strstart;
        let match;
        let len;
        let best_len = this.prev_length;
        let limit = this.strstart > (this.w_size - this.MIN_LOOKAHEAD) ? this.strstart - (this.w_size - this.MIN_LOOKAHEAD) : 0;
        let nice_match = this.nice_match;
        let wmask = this.w_mask;
        let strend = this.strstart + this.MAX_MATCH;
        let scan_end1 = this.window[scan + best_len - 1];
        let scan_end = this.window[scan + best_len];
        if (this.prev_length >= this.good_match) {
            chain_length = (chain_length >> 2) ;
        }
        if (nice_match > this.lookahead)
            nice_match = this.lookahead;
        do {
            match = cur_match;
            if (this.window[match + best_len] != scan_end || this.window[match + best_len - 1] != scan_end1 || this.window[match] != this.window[scan] || this.window[++match] != this.window[scan + 1])
                continue;
            scan += 2;
            match++;
            do {
            } while (this.window[++scan] == this.window[++match] && this.window[++scan] == this.window[++match] && this.window[++scan] == this.window[++match] && this.window[++scan] == this.window[++match] && this.window[++scan] == this.window[++match] && this.window[++scan] == this.window[++match] && this.window[++scan] == this.window[++match] && this.window[++scan] == this.window[++match] && scan < strend);
            len = this.MAX_MATCH - ((strend - scan) & 0xFFFFFFFF);
            scan = strend - this.MAX_MATCH;
            if (len > best_len) {
                this.match_start = cur_match;
                best_len = len;
                if (len >= nice_match)
                    break;
                scan_end1 = this.window[scan + best_len - 1];
                scan_end = this.window[scan + best_len];
            }
        } while ((cur_match = ((this.prev[(cur_match & wmask) ] & 0xffff) )) > limit && --chain_length != 0);
        if (best_len <= this.lookahead)
            return best_len;
        return this.lookahead;
    }
    deflateInit(strm, level, bits) {
        if (bits != undefined) {
            return this.deflateInit2(strm, level, this.Z_DEFLATED, bits, this.DEF_MEM_LEVEL, this.Z_DEFAULT_STRATEGY);
        }
        else {
            return this.deflateInit(strm, level, this.MAX_WBITS);
        }
    }
    deflateInit2(strm, level, method, windowBits, memLevel, strategy) {
        let noheader = 0;
        strm.msg = null;
        if (level == this.Z_DEFAULT_COMPRESSION)
            level = 6;
        if (windowBits < 0) {
            noheader = 1;
            windowBits = -windowBits;
        }
        if (memLevel < 1 || memLevel > this.MAX_MEM_LEVEL || method != this.Z_DEFLATED || windowBits < 9 || windowBits > 15 || level < 0 || level > 9 || strategy < 0 || strategy > this.Z_HUFFMAN_ONLY) {
            return this.Z_STREAM_ERROR;
        }
        strm.dstate = this;
        this.noheader = noheader;
        this.w_bits = windowBits;
        this.w_size = (1 << this.w_bits) ;
        this.w_mask = this.w_size - 1;
        this.hash_bits = memLevel + 7;
        this.hash_size = (1 << this.hash_bits) ;
        this.hash_mask = this.hash_size - 1;
        this.hash_shift = Math.floor(((this.hash_bits + this.MIN_MATCH - 1) / this.MIN_MATCH));
        
        let windowLength = this.w_size * 2;
        let prevLength = this.w_size;
        let headLength = this.hash_size;

        this.window = [];
        this.prev = [];
        this.head = [];
        this.lit_bufsize = (1 << (memLevel + 6));
        let pending_bufLength = this.lit_bufsize * 4;
        this.pending_buf = [];
        let largestLength = Math.max(windowLength, headLength, pending_bufLength);

        for (let i = 0; i < largestLength; i++)
        {
            if (i < windowLength){
                this.window[i] = 0;
            }
            if (i < prevLength){
                this.prev[i] = 0;
            }
            if (i < headLength) {
                this.head[i] = 0;
            }
            if (i < pending_bufLength) {
                this.pending_buf[i] = 0;
            }
        }
        
        this.pending_buf_size = this.lit_bufsize * 4;
        this.d_buf = this.lit_bufsize;
        this.l_buf = (1 + 2) * this.lit_bufsize;
        this.level = level;
        this.strategy = strategy;
        this.method = method & 255;
        return this.deflateReset(strm);
    }
    deflateReset(strm) {
        strm.total_in = strm.total_out = 0;
        strm.msg = null;
        strm.data_type = this.Z_UNKNOWN;
        this.pending = 0;
        this.pending_out = 0;
        if (this.noheader < 0) {
            this.noheader = 0;
        }
        this.status = (this.noheader != 0) ? this.BUSY_STATE : this.INIT_STATE;
        strm.adler = strm._adler.adler32(0, null, 0, 0);
        this.last_flush = this.Z_NO_FLUSH;
        this.tr_init();
        this.lm_init();
        return this.Z_OK;
    }
    deflateEnd() {
        if (this.status != this.INIT_STATE && this.status != this.BUSY_STATE && this.status != this.FINISH_STATE) {
            return this.Z_STREAM_ERROR;
        }
        this.pending_buf = null;
        this.head = null;
        this.prev = null;
        this.window = null;
        return this.status == this.BUSY_STATE ? this.Z_DATA_ERROR : this.Z_OK;
    }
    deflateParams(strm, _level, _strategy) {
        let err = this.Z_OK;
        if (_level == this.Z_DEFAULT_COMPRESSION) {
            _level = 6;
        }
        if (_level < 0 || _level > 9 || _strategy < 0 || _strategy > this.Z_HUFFMAN_ONLY) {
            return this.Z_STREAM_ERROR;
        }
        if (this.config_table[this.level].func != this.config_table[_level].func && strm.total_in != 0) {
            err = strm.deflate(this.Z_PARTIAL_FLUSH);
        }
        if (this.level != _level) {
            this.level = _level;
            this.max_lazy_match = this.config_table[this.level].max_lazy;
            this.good_match = this.config_table[this.level].good_length;
            this.nice_match = this.config_table[this.level].nice_length;
            this.max_chain_length = this.config_table[this.level].max_chain;
        }
        this.strategy = _strategy;
        return err;
    }
    deflateSetDictionary(strm, dictionary, dictLength) {
        let length = dictLength;
        let index = 0;
        if (dictionary == null || this.status != this.INIT_STATE)
            return this.Z_STREAM_ERROR;
        strm.adler = strm._adler.adler32(strm.adler, dictionary, 0, dictLength);
        if (length < this.MIN_MATCH)
            return this.Z_OK;
        if (length > this.w_size - this.MIN_LOOKAHEAD) {
            length = this.w_size - this.MIN_LOOKAHEAD;
            index = dictLength - length;
        }
        this.window = ExtendedArray.Copy(dictionary, index, this.window, 0, length);
        this.strstart = length;
        this.block_start = length;
        this.ins_h = (this.window[0] & 0xff) ;
        this.ins_h = ((((this.ins_h) << this.hash_shift) ^ (this.window[1] & 0xff)) & this.hash_mask) ;
        for (let n = 0; n <= length - this.MIN_MATCH; n++) {
            this.ins_h = ((((this.ins_h) << this.hash_shift) ^ (this.window[(n) + (this.MIN_MATCH - 1)] & 0xff)) & this.hash_mask) ;
            this.prev[(n & this.w_mask) ] = this.head[this.ins_h];
            this.head[this.ins_h] = n & 0xffff;
        }
        return this.Z_OK;
    }
    deflate(strm, flush) {
        this.strm = strm;
        let old_flush;
        if (flush > this.Z_FINISH || flush < 0) {
            return this.Z_STREAM_ERROR;
        }
        if (this.strm.next_out == null || (this.strm.next_in == null && this.strm.avail_in != 0) || (this.status == this.FINISH_STATE && flush != this.Z_FINISH)) {
            this.strm.msg = Deflate.z_errmsg[this.Z_NEED_DICT - (this.Z_STREAM_ERROR)];
            return this.Z_STREAM_ERROR;
        }
        if (this.strm.avail_out == 0) {
            this.strm.msg = Deflate.z_errmsg[this.Z_NEED_DICT - (this.Z_BUF_ERROR)];
            return this.Z_BUF_ERROR;
        }
        old_flush = this.last_flush;
        this.last_flush = flush;
        if (this.status == this.INIT_STATE) {
            let header = (this.Z_DEFLATED + (((this.w_bits - 8) << 4)) << 8) ;
            let level_flags = (((this.level - 1) & 0xff) >> 1) ;
            if (level_flags > 3)
                level_flags = 3;
            header = (header | (level_flags << 6)) ;
            if (this.strstart != 0)
                header = (header | this.PRESET_DICT) ;
            header += 31 - (header % 31);
            this.status = this.BUSY_STATE;
            this.putShortMSB(header);
            if (this.strstart != 0) {
                this.putShortMSB((SupportClass.URShift(this.strm.adler, 16)) & 0xFFFFFFFF);
                this.putShortMSB((this.strm.adler & 0xffff) & 0xFFFFFFFF );
            }
            this.strm.adler = this.strm._adler.adler32(0, null, 0, 0);
        }
        if (this.pending != 0) {
            this.strm.flush_pending();
            if (this.strm.avail_out == 0) {
                this.last_flush = -1;
                SupportClass.CopyObject(strm, this.strm);
                return this.Z_OK;
            }
        }
        else if (this.strm.avail_in == 0 && flush <= old_flush && flush != this.Z_FINISH) {
            this.strm.msg = Deflate.z_errmsg[this.Z_NEED_DICT - (this.Z_BUF_ERROR)];
            SupportClass.CopyObject(strm, this.strm);
            return this.Z_BUF_ERROR;
        }
        if (this.status == this.FINISH_STATE && this.strm.avail_in != 0) {
            this.strm.msg = Deflate.z_errmsg[this.Z_NEED_DICT - (this.Z_BUF_ERROR)];
            SupportClass.CopyObject(strm, this.strm);
            return this.Z_BUF_ERROR;
        }
        if (this.strm.avail_in != 0 || this.lookahead != 0 || (flush != this.Z_NO_FLUSH && this.status != this.FINISH_STATE)) {
            let bstate = -1;
            switch (this.config_table[this.level].func) {
                case this.STORED:
                    bstate = this.deflate_stored(flush);
                    break;
                case this.FAST:
                    bstate = this.deflate_fast(flush);
                    break;
                case this.SLOW:
                    bstate = this.deflate_slow(flush);
                    break;
                default:
                    break;
            }
            if (bstate == this.FinishStarted || bstate == this.FinishDone) {
                this.status = this.FINISH_STATE;
            }
            if (bstate == this.NeedMore || bstate == this.FinishStarted) {
                if (this.strm.avail_out == 0) {
                    this.last_flush = -1;
                }
                SupportClass.CopyObject(strm, this.strm);
                return this.Z_OK;
            }
            if (bstate == this.BlockDone) {
                if (flush == this.Z_PARTIAL_FLUSH) {
                    this._tr_align();
                }
                else {
                    this._tr_stored_block(0, 0, false);
                    if (flush == this.Z_FULL_FLUSH) {
                        for (let i = 0; i < this.hash_size; i++)
                            this.head[i] = 0;
                    }
                }
                this.strm.flush_pending();
                if (this.strm.avail_out == 0) {
                    this.last_flush = -1;
                    SupportClass.CopyObject(strm, this.strm);
                    return this.Z_OK;
                }
            }
        }
        if (flush != this.Z_FINISH)
        {
            SupportClass.CopyObject(strm, this.strm);
            return this.Z_OK;
        }
        if (this.noheader != 0)
        {
            SupportClass.CopyObject(strm, this.strm);
            return this.Z_STREAM_END;
        }
        this.putShortMSB((SupportClass.URShift(this.strm.adler, 16)) & 0xFFFFFFFF);
        this.putShortMSB((this.strm.adler & 0xffff) & 0xFFFFFFFF );
        this.strm.flush_pending();
        this.noheader = -1;
        SupportClass.CopyObject(strm, this.strm);
        return this.pending != 0 ? this.Z_OK : this.Z_STREAM_END;
    }
}
Deflate.z_errmsg = ["need dictionary", "stream end", "", "file error", "stream error", "data error", "insufficient memory", "buffer error", "incompatible version", ""];
class Inflate {
    constructor() {
        this.MAX_WBITS = 15;
        this.PRESET_DICT = 0x20;
        this.Z_NO_FLUSH = 0;
        this.Z_PARTIAL_FLUSH = 1;
        this.Z_SYNC_FLUSH = 2;
        this.Z_FULL_FLUSH = 3;
        this.Z_FINISH = 4;
        this.Z_DEFLATED = 8;
        this.Z_OK = 0;
        this.Z_STREAM_END = 1;
        this.Z_NEED_DICT = 2;
        this.Z_ERRNO = -1;
        this.Z_STREAM_ERROR = -2;
        this.Z_DATA_ERROR = -3;
        this.Z_MEM_ERROR = -4;
        this.Z_BUF_ERROR = -5;
        this.Z_VERSION_ERROR = -6;
        this.METHOD = 0;
        this.FLAG = 1;
        this.DICT4 = 2;
        this.DICT3 = 3;
        this.DICT2 = 4;
        this.DICT1 = 5;
        this.DICT0 = 6;
        this.BLOCKS = 7;
        this.CHECK4 = 8;
        this.CHECK3 = 9;
        this.CHECK2 = 10;
        this.CHECK1 = 11;
        this.DONE = 12;
        this.BAD = 13;
        this.was = [];
        this.mark = [0, 0, SupportClass.Identity(0xff) & 255, SupportClass.Identity(0xff) & 255];
    }
    inflateReset(z) {
        if (z == null || z.istate == null)
            return this.Z_STREAM_ERROR;
        z.total_in = z.total_out = 0;
        z.msg = null;
        z.istate.mode = z.istate.nowrap != 0 ? this.BLOCKS : this.METHOD;
        z.istate.blocks.reset(z, null);
        return this.Z_OK;
    }
    inflateEnd(z) {
        if (this.blocks != null)
            this.blocks.free(z);
        this.blocks = null;
        return this.Z_OK;
    }
    inflateInit(z, w) {
        z.msg = null;
        this.blocks = null;
        this.nowrap = 0;
        if (w < 0) {
            w = -w;
            this.nowrap = 1;
        }
        if (w < 8 || w > 15) {
            this.inflateEnd(z);
            return this.Z_STREAM_ERROR;
        }
        this.wbits = w;
        z.istate.blocks = new InfBlocks(z, z.istate.nowrap != 0 ? null : this, (1 << w) );
        this.inflateReset(z);
        return this.Z_OK;
    }
    inflate(z, f) {
        let r;
        let b;
        if (z == null || z.istate == null || z.next_in == null)
            return this.Z_STREAM_ERROR;
        f = f == this.Z_FINISH ? this.Z_BUF_ERROR : this.Z_OK;
        r = this.Z_BUF_ERROR;
        while (true) {
            switch (z.istate.mode) {
                case this.METHOD:
                    if (z.avail_in == 0)
                        return r;
                    r = f;
                    z.avail_in--;
                    z.total_in++;
                    if ((((z.istate.method = z.next_in[z.next_in_index++]) & 0xf) ) != this.Z_DEFLATED) {
                        z.istate.mode = this.BAD;
                        z.msg = "unknown compression method";
                        z.istate.marker = 5;
                        break;
                    }
                    if (((z.istate.method >> 4) ) + 8 > z.istate.wbits) {
                        z.istate.mode = this.BAD;
                        z.msg = "invalid window size";
                        z.istate.marker = 5;
                        break;
                    }
                    z.istate.mode = this.FLAG;
                case this.FLAG:
                    if (z.avail_in == 0)
                        return r;
                    r = f;
                    z.avail_in--;
                    z.total_in++;
                    b = ((z.next_in[z.next_in_index++]) & 0xff) ;
                    if (((((z.istate.method << 8) ) + b) % 31) != 0) {
                        z.istate.mode = this.BAD;
                        z.msg = "incorrect header check";
                        z.istate.marker = 5;
                        break;
                    }
                    if (((b & this.PRESET_DICT) ) == 0) {
                        z.istate.mode = this.BLOCKS;
                        break;
                    }
                    z.istate.mode = this.DICT4;
                case this.DICT4:
                    if (z.avail_in == 0)
                        return r;
                    r = f;
                    z.avail_in--;
                    z.total_in++;
                    z.istate.need = (((z.next_in[z.next_in_index++] & 0xff) << 24) & (0xff000000 & 0xFFFFFFFF)) ;
                    z.istate.mode = this.DICT3;
                case this.DICT3:
                    if (z.avail_in == 0)
                        return r;
                    r = f;
                    z.avail_in--;
                    z.total_in++;
                    z.istate.need += ((((z.next_in[z.next_in_index++] & 0xff) << 16) & 0xff0000) );
                    z.istate.mode = this.DICT2;
                case this.DICT2:
                    if (z.avail_in == 0)
                        return r;
                    r = f;
                    z.avail_in--;
                    z.total_in++;
                    z.istate.need += ((((z.next_in[z.next_in_index++] & 0xff) << 8) & 0xff00) );
                    z.istate.mode = this.DICT1;
                case this.DICT1:
                    if (z.avail_in == 0)
                        return r;
                    r = f;
                    z.avail_in--;
                    z.total_in++;
                    z.istate.need += ((z.next_in[z.next_in_index++] & 0xff) );
                    z.adler = z.istate.need;
                    z.istate.mode = this.DICT0;
                    return this.Z_NEED_DICT;
                case this.DICT0:
                    z.istate.mode = this.BAD;
                    z.msg = "need dictionary";
                    z.istate.marker = 0;
                    return this.Z_STREAM_ERROR;
                case this.BLOCKS:
                    r = z.istate.blocks.proc(z, r);
                    if (r == this.Z_DATA_ERROR) {
                        z.istate.mode = this.BAD;
                        z.istate.marker = 0;
                        break;
                    }
                    if (r == this.Z_OK) {
                        r = f;
                    }
                    if (r != this.Z_STREAM_END) {
                        return r;
                    }
                    r = f;
                    z.istate.blocks.reset(z, z.istate.was);
                    if (z.istate.nowrap != 0) {
                        z.istate.mode = this.DONE;
                        break;
                    }
                    z.istate.mode = this.CHECK4;
                case this.CHECK4:
                    if (z.avail_in == 0)
                        return r;
                    r = f;
                    z.avail_in--;
                    z.total_in++;
                    z.istate.need = (((z.next_in[z.next_in_index++] & 0xff) << 24) & (0xff000000 & 0xFFFFFFFF));
                    z.istate.mode = this.CHECK3;
                case this.CHECK3:
                    if (z.avail_in == 0)
                        return r;
                    r = f;
                    z.avail_in--;
                    z.total_in++;
                    z.istate.need += ((((z.next_in[z.next_in_index++] & 0xff) << 16) & 0xff0000) );
                    z.istate.mode = this.CHECK2;
                case this.CHECK2:
                    if (z.avail_in == 0)
                        return r;
                    r = f;
                    z.avail_in--;
                    z.total_in++;
                    z.istate.need += ((((z.next_in[z.next_in_index++] & 0xff) << 8) & 0xff00) );
                    z.istate.mode = this.CHECK1;
                case this.CHECK1:
                    if (z.avail_in == 0)
                        return r;
                    r = f;
                    z.avail_in--;
                    z.total_in++;
                    z.istate.need += ((z.next_in[z.next_in_index++] & 0xff) );
                    if (((z.istate.was[0]) & 0xFFFFFFFF) != ((z.istate.need) & 0xFFFFFFFF)) {
                        z.istate.mode = this.BAD;
                        z.msg = "incorrect data check";
                        z.istate.marker = 5;
                        break;
                    }
                    z.istate.mode = this.DONE;
                case this.DONE:
                    return this.Z_STREAM_END;
                case this.BAD:
                    return this.Z_DATA_ERROR;
                default:
                    return this.Z_STREAM_ERROR;
            }
        }
    }
    inflateSetDictionary(z, dictionary, dictLength) {
        let index = 0;
        let length = dictLength;
        if (z == null || z.istate == null || z.istate.mode != this.DICT0)
            return this.Z_STREAM_ERROR;
        if (z._adler.adler32(1, dictionary, 0, dictLength) != z.adler) {
            return this.Z_DATA_ERROR;
        }
        z.adler = z._adler.adler32(0, null, 0, 0);
        if (length >= ((1 << z.istate.wbits) )) {
            length = ((1 << z.istate.wbits) ) - 1;
            index = dictLength - length;
        }
        z.istate.blocks.set_dictionary(dictionary, index, length);
        z.istate.mode = this.BLOCKS;
        return this.Z_OK;
    }
    inflateSync(z) {
        let n;
        let p;
        let m;
        let r, w;
        if (z == null || z.istate == null)
            return this.Z_STREAM_ERROR;
        if (z.istate.mode != this.BAD) {
            z.istate.mode = this.BAD;
            z.istate.marker = 0;
        }
        if ((n = z.avail_in) == 0)
            return this.Z_BUF_ERROR;
        p = z.next_in_index;
        m = z.istate.marker;
        while (n != 0 && m < 4) {
            if (z.next_in[p] == this.mark[m]) {
                m++;
            }
            else if (z.next_in[p] != 0) {
                m = 0;
            }
            else {
                m = 4 - m;
            }
            p++;
            n--;
        }
        z.total_in += p - z.next_in_index;
        z.next_in_index = p;
        z.avail_in = n;
        z.istate.marker = m;
        if (m != 4) {
            return this.Z_DATA_ERROR;
        }
        r = z.total_in;
        w = z.total_out;
        this.inflateReset(z);
        z.total_in = r;
        z.total_out = w;
        z.istate.mode = this.BLOCKS;
        return this.Z_OK;
    }
    inflateSyncPoint(z) {
        if (z == null || z.istate == null || z.istate.blocks == null)
            return this.Z_STREAM_ERROR;
        return z.istate.blocks.sync_point();
    }
}
class ExtendedArray extends Array {
    static Copy(sourceArray, sourceIndex, destinationArray, destinationIndex, length) {
        if (sourceIndex >= sourceArray.length) { return destinationArray; }
        if (destinationIndex > destinationArray.length) { destinationIndex = destinationArray.length; }

        let sourceArrayData = sourceArray.slice(sourceIndex, sourceIndex + length);
        let resultArray = [];
        if ((destinationIndex == 0 && destinationArray.length == 0) || destinationIndex == destinationArray.length)
        {
            resultArray = destinationArray.concat(sourceArrayData);
        }
        else {
            let destinationArrayPart1 = destinationArray.slice(0, destinationIndex);
            if ((destinationIndex + length) >= destinationArray.length)
            {
                resultArray = destinationArrayPart1.concat(sourceArrayData);
            }
            else {
                let destinationArrayPart2 = destinationArray.slice(destinationIndex + length);
                resultArray = destinationArrayPart1.concat(sourceArrayData).concat(destinationArrayPart2);
            }
        }
        return resultArray;
    };
}
class ZStream {
    constructor() {
        this.MAX_WBITS = 15;
        this.DEF_WBITS = this.MAX_WBITS;
        this.Z_NO_FLUSH = 0;
        this.Z_PARTIAL_FLUSH = 1;
        this.Z_SYNC_FLUSH = 2;
        this.Z_FULL_FLUSH = 3;
        this.Z_FINISH = 4;
        this.MAX_MEM_LEVEL = 9;
        this.Z_OK = 0;
        this.Z_STREAM_END = 1;
        this.Z_NEED_DICT = 2;
        this.Z_ERRNO = -1;
        this.Z_STREAM_ERROR = -2;
        this.Z_DATA_ERROR = -3;
        this.Z_MEM_ERROR = -4;
        this.Z_BUF_ERROR = -5;
        this.Z_VERSION_ERROR = -6;
        this._adler = new Adler32();
        this.TotalFlushed = 0;
    }
    inflateInit(w = undefined) {
        if (w != undefined) {
            this.istate = new Inflate();
            return this.istate.inflateInit(this, w);
        }
        else {
            return this.inflateInit(this.DEF_WBITS);
        }
    }
    ;
    inflate(f) {
        if (this.istate == null)
            return this.Z_STREAM_ERROR;
        return this.istate.inflate(this, f);
    }
    ;
    inflateEnd() {
        if (this.istate == null)
            return this.Z_STREAM_ERROR;
        let ret = this.istate.inflateEnd(this);
        this.istate = null;
        return ret;
    }
    ;
    inflateSync() {
        if (this.istate == null)
            return this.Z_STREAM_ERROR;
        return this.istate.inflateSync(this);
    }
    ;
    inflateSetDictionary(dictionary, dictLength) {
        if (this.istate == null)
            return this.Z_STREAM_ERROR;
        return this.istate.inflateSetDictionary(this, dictionary, dictLength);
    }
    ;
    deflateInit(level, bits = undefined) {
        if (bits != undefined) {
            this.dstate =  new Deflate();
            Deflate.object.CurrentLoop = undefined;
            return this.dstate.deflateInit(this, level, bits);
        }
        else {
            return this.deflateInit(level, this.MAX_WBITS);
        }
    }
    ;
    deflate(flush) {
        if (this.dstate == null) {
            return this.Z_STREAM_ERROR;
        }
        return this.dstate.deflate(this, flush);
    }
    ;
    deflateEnd() {
        if (this.dstate == null)
            return this.Z_STREAM_ERROR;
        let ret = this.dstate.deflateEnd();
        this.dstate = null;
        return ret;
    }
    ;
    deflateParams(level, strategy) {
        if (this.dstate == null)
            return this.Z_STREAM_ERROR;
        return this.dstate.deflateParams(this, level, strategy);
    }
    ;
    deflateSetDictionary(dictionary, dictLength) {
        if (this.dstate == null)
            return this.Z_STREAM_ERROR;
        return this.dstate.deflateSetDictionary(this, dictionary, dictLength);
    }
    ;
    flush_pending() {
        let len = this.dstate.pending;
        if (len > this.avail_out)
            len = this.avail_out;
        if (len == 0)
            return;
        if (this.dstate.pending_buf.length <= this.dstate.pending_out || this.next_out.length <= this.next_out_index || this.dstate.pending_buf.length < (this.dstate.pending_out + len) || this.next_out.length < (this.next_out_index + len)) {
        }
        this.next_out = ExtendedArray.Copy(this.dstate.pending_buf, this.dstate.pending_out, this.next_out, this.next_out_index, len);
        this.next_out_index += len;
        this.dstate.pending_out += len;
        this.total_out += len;
        this.avail_out -= len;
        this.dstate.pending -= len;
        if (this.dstate.pending == 0) {
            this.dstate.pending_out = 0;
        }
    }
    ;
    read_buf(buf, start, size) {
        let len = this.avail_in;
        if (len > size)
            len = size;
        if (len == 0)
            return 0;
        this.avail_in -= len;
        if (this.dstate.noheader == 0) {
            this.adler = this._adler.adler32(this.adler, this.next_in, this.next_in_index, len);
        }
        buf = ExtendedArray.Copy(this.next_in, this.next_in_index, buf, start, len);
        this.next_in_index += len;
        this.total_in += len;
        return { len: len, buf: buf };
    }
    ;
    free() {
        this.next_in = null;
        this.next_out = null;
        this.msg = null;
        this._adler = null;
    }
    ;
}
class ZInputStream {
    constructor(in_Renamed, level = undefined) {
        this.z = new ZStream();
        this.bufsize = 512;
        this.buf1 = [];
        this.nomoreinput = false;
        this.in_Renamed = null;
        if (level == undefined) {
            this.InitBlock();
            this.in_Renamed = in_Renamed;
            this.z.inflateInit();
            this.compress = false;
            this.z.next_in = this.buf;
            this.z.next_in_index = 0;
            this.z.avail_in = 0;
        }
        else {
            this.InitBlock();
            this.in_Renamed = in_Renamed;
            this.z.deflateInit(level);
            this.compress = true;
            this.z.next_in = this.buf;
            this.z.next_in_index = 0;
            this.z.avail_in = 0;
        }
    }
    InitBlock() {
        this.flush = zlibConst.Z_NO_FLUSH;
        this.buf = [];
    }
    get FlushMode() {
        return (this.flush);
    }
    set FlushMode(value) {
        this.flush = value;
    }
    get TotalIn() {
        return this.z.total_in;
    }
    get TotalOut() {
        return this.z.total_out;
    }
    Read() {
        if (this.read(this.buf1, 0, 1) == -1)
            return (-1);
        return ((this.buf1[0] & 0xFF) );
    }
    read(b, off, len) {
        if (len == 0)
            return (0);
        let err;
        this.z.next_out = b;
        this.z.next_out_index = off;
        this.z.avail_out = len;
        do {
            if ((this.z.avail_in == 0) && (!this.nomoreinput)) {
                this.z.next_in_index = 0;
                this.z.avail_in = SupportClass.ReadInput(this.in_Renamed, this.buf, 0, this.bufsize);
                if (this.z.avail_in == -1) {
                    this.z.avail_in = 0;
                    this.nomoreinput = true;
                }
            }
            if (this.compress)
                err = this.z.deflate(this.flush);
            else
                err = this.z.inflate(this.flush);
            if (this.nomoreinput && (err == zlibConst.Z_BUF_ERROR))
                return (-1);
            if (err != zlibConst.Z_OK && err != zlibConst.Z_STREAM_END)
                throw (this.compress ? "de" : "in") + "flating: " + this.z.msg;
            if (this.nomoreinput && (this.z.avail_out == len))
                return (-1);
        } while (this.z.avail_out == len && err == zlibConst.Z_OK);
        return (len - this.z.avail_out);
    }
}
class ZOutputStream {
    constructor(out_Renamed, level = undefined) {
        this.z = new ZStream();
        this.bufsize = 4096;
        this.buf1 = [0];
        if (level == undefined) {
            this.InitBlock();
            this.out_Renamed = out_Renamed;
            this.z.inflateInit(undefined);
            this.compress = false;
        }
        else {
            this.InitBlock();
            this.out_Renamed = out_Renamed;
            this.z.deflateInit(level, undefined);
            this.compress = true;
        }
    }
    InitBlock() {
        this.flush_Renamed_Field = zlibConst.Z_NO_FLUSH;
        this.buf = [];
    }
    get FlushMode() {
        return this.flush_Renamed_Field;
    }
    set FlushMode(value) {
        this.flush_Renamed_Field = value;
    }
    get TotalIn() {
        return this.z.total_in;
    }
    get TotalOut() {
        return this.z.total_out;
    }
    WriteByte(b) {
        this.buf1[0] = b & 255;
        this.Write(this.buf1, 0, 1);
    }
    Write(b1, off, len) {
        if (len == 0)
            return;
        let err;
        let b = [];

        b = ExtendedArray.Copy(b1, 0, b, 0, b1.length);
        this.z.next_in = b;
        this.z.next_in_index = off;
        this.z.avail_in = len;
        do {
            this.z.next_out = this.buf;
            this.z.next_out_index = 0;
            this.z.avail_out = this.bufsize;
            if (this.compress)
                err = this.z.deflate(this.flush_Renamed_Field);
            else
                err = this.z.inflate(this.flush_Renamed_Field);
            if (err != zlibConst.Z_OK && err != zlibConst.Z_STREAM_END)
                throw (this.compress ? "de" : "in") + "flating: " + this.z.msg;
            this.buf = this.z.next_out;
            this.out_Renamed = ExtendedArray.Copy(this.z.next_out, 0, this.out_Renamed, this.out_Renamed.length, this.bufsize - this.z.avail_out);
        } while (this.z.avail_in > 0 || this.z.avail_out == 0);
    }
    finish() {
        let err;
        do {
            this.z.next_out = this.buf;
            this.z.next_out_index = 0;
            this.z.avail_out = this.bufsize;
            if (this.compress) {
                err = this.z.deflate(zlibConst.Z_FINISH);
            }
            else {
                err = this.z.inflate(zlibConst.Z_FINISH);
            }
            if (err != zlibConst.Z_STREAM_END && err != zlibConst.Z_OK)
                throw (this.compress ? "de" : "in") + "flating: " + this.z.msg;
            if (this.bufsize - this.z.avail_out > 0) {
                this.buf = this.z.next_out;
                this.out_Renamed = ExtendedArray.Copy(this.z.next_out, 0, this.out_Renamed, this.out_Renamed.length, this.bufsize - this.z.avail_out);
            }
        } while (this.z.avail_in > 0 || this.z.avail_out == 0);
        try {
            this.Flush();
        }
        catch (error) {
        }
    }
    end() {
        if (this.compress) {
            this.z.deflateEnd();
        }
        else {
            this.z.inflateEnd();
        }
        this.z.free();
        this.z = null;
    }
    Close() {
        try {
            try {
                this.finish();
            }
            catch (error) {
            }
        }
        finally {
            this.end();
        }
    }
    Flush() {
    }
}