#!/bin/bash
# Kullanım: ./dns-karsilastir.sh <yeni-ns>   (ör. ns1045.ui-dns.de)
# GoDaddy'deki mevcut kayıtlarla yeni sunucudaki kayıtları karşılaştırır. Web (A/www) farkı beklenir; e-posta kayıtlarında fark OLMAMALI.
OLD=ns17.domaincontrol.com; NEW=${1:?yeni nameserver verin}
D=siriusglobal.de; fark=0
while read n t; do
  a=$(dig +short @$OLD $n $t | sort); b=$(dig +short @$NEW $n $t | sort)
  if [ "$a" == "$b" ]; then echo "AYNI   $t $n"; else echo "FARK!  $t $n"; echo "   eski: $(echo $a)"; echo "   yeni: $(echo $b)"; fark=1; fi
done <<L
$D MX
$D TXT
autodiscover.$D CNAME
selector1._domainkey.$D CNAME
selector2._domainkey.$D CNAME
mail._domainkey.$D TXT
lyncdiscover.$D CNAME
sip.$D CNAME
enterpriseregistration.$D CNAME
enterpriseenrollment.$D CNAME
_sip._tls.$D SRV
_sipfederationtls._tcp.$D SRV
_dmarc.$D TXT
$D A
www.$D CNAME
www.$D A
L
exit $fark
